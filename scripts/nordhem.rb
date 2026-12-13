# Run only in a fresh, isolated Rails capture database. See README.
abort "Use a fresh capture database" unless Rails.env.development? &&
  ActiveRecord::Base.connection.current_database == "logven_nordhem_marketing_furniture" &&
  Workspace.unscoped.none? && User.unscoped.none?

require Rails.root.join("db/seeds/nordhem")
require File.join(ENV.fetch("NORDHEM_SEED"), "db/seeds/nordhem")

module MarketingSample
  def operation_definitions
    @teams ||= [
      {name: "Operations", description: "Stock, sales and replenishment across eight stores.", sheets: retail_sheets},
      {name: "Engineering", description: "Product drawings, supplier records and production checks.", sheets: range_sheets},
      {name: "Supply Chain", description: "Supplier orders and deliveries to four distribution centres.", sheets: supply_sheets},
      {name: "Customer Service", description: "Home deliveries, returns and customer enquiries.", sheets: customer_sheets},
      {name: "Finance", description: "Supplier invoices and budgets by department.", sheets: finance_sheets}
    ]
  end

  def workflow_definitions
    super + [returns_reconciliation, {
      name: "Seat Inspection", category: "inventory", seed_input: {}, input_shape: {},
      description: "Flag LYCKA seats with mounting holes outside tolerance.",
      prompt: "Check each LYCKA seat against the mounting drawing and list exceptions.",
      goal: "Keep seats that do not fit out of the assembly line.", inputs: "None.",
      data: "Reads sample numbers and hole spacing from Seat Inspections.",
      external_actions: "None.", approach: "Compare centre distances with the drawing limits.",
      rules: "Include both limits. Flag any distance below 31.5 mm or above 32.5 mm.",
      tests: [{"name" => "Batch B24", "input" => {}}],
      code: <<~JS
        async function run(input, ctx) {
          const seats = ctx.sheets.list_records("seat_inspections");
          const exceptions = seats.filter(row => row.spacing_mm < 31.5 || row.spacing_mm > 32.5);
          return { inspected: seats.length, exceptions: exceptions.map(row => row.sample) };
        }
      JS
    }]
  end

  def people_board
    board = super
    board.merge(name: "Team Capacity", description: "Service queues and staffing by department.",
      panels: customer_board.fetch(:panels).first(3) + board.fetch(:panels)[1, 2])
  end


  def weekly_store_sales
    # Keep the original ten-week total while modelling a promotion and quieter weeks.
    rows = super
    return rows if @adjusted
    @adjusted = true
    rng = Random.new(1020)
    rows.each_slice(10) do |store|
      offsets = [-8000, 17000, -13000, 3000, -18000, 14000, -28000, 58000, -21000]
      offsets.map! { |d| d + rng.rand(-4500..4500) }
      offsets << -offsets.sum
      store.zip(offsets).each do |row, delta|
        row[:revenue_eur] += delta
        row[:transactions] = (row[:revenue_eur] / row[:basket_eur]).round
        row[:footfall] = (row[:transactions] * 100.0 / row[:conversion_percent]).round
        row[:units_sold] = (row[:revenue_eur] / rng.rand(48.0..61.0)).round
        row[:returns_units] = (row[:units_sold] * rng.rand(0.02..0.06)).round
      end
    end
    rows
  end

  def customer_returns
    reasons = ["Damaged in transit", "Missing hardware", "Changed mind", "Wrong item", "Quality issue"]
    super.each_with_index do |row, i|
      row[:resolution] = "Refund" if row[:return_ref] == "RT-2026-2209"
      row[:reason] = reasons.fetch([0,1,2,3,4,0,2,1,3,0,2,2,0,1,4,0,2,1,2,0].fetch(i))
    end
  end

  def range_sheets
    holes = JSON.parse(File.read(File.join(__dir__, "inspections.json")))
    rows = holes.map.with_index do |tenths, i|
      {sample: format("B24-%02d", i+1), spacing_mm: tenths / 10.0,
       outside_tolerance: !(315..325).cover?(tenths), product_id: 19}
    end
    reports = [
      {batch: "B24", store_id: 1, product_id: 19, issue: "The second bolt won’t go in.", decision: "On hold"},
      {batch: "B24", store_id: 7, product_id: 19, issue: "The seat won’t sit straight.", decision: "On hold"}
    ]
    super + [sheet_definition("Assembly Reports", "Store reports by batch number.",
      ["batch", "issue", "decision"], reports, references: [{table: "Stores", name: "Store"}, {table: "Product Range", name: "Product"}]),
      sheet_definition("Seat Inspections", "LYCKA chair mounting holes, 32 mm apart with a tolerance of 0.5 mm.",
      ["sample", {name: "spacing_mm", shape: "number", decimals: 1}, ["outside_tolerance", "bool"]], rows,
      references: [{table: "Product Range", name: "Product"}])]
  end
end

DevelopmentSeed::Nordhem.prepend(MarketingSample)
DevelopmentSeed::Nordhem.new.run
workspace = Workspace.find_by!(name: "Nordhem")
membership = workspace.memberships.find_by!(user: User.find_by!(name: "Liv Andersson"))
user = membership.user
orders = workspace.tables.find_by!(name: "Purchase Orders")
shipments = workspace.tables.find_by!(name: "Inbound Shipments")
follow_up = workspace.workflows.find_by!(name: "Purchase Order Follow-up")
late = follow_up.runs.live.first.output.fetch("late_orders")

ActiveRecord::Base.transaction do
  rng = Random.new(4139)
  workspace.workflows.each do |worker|
    example = worker.runs.live.first
    next unless example
    date = Date.new(2026, 12, 11)
    times = (0...28).flat_map do |offset|
      day = date - offset
      count = case worker.name
      when "Seat Inspection" then day.on_weekend? ? 0 : rng.rand(0..4)
      when "Returns Triage" then day.on_weekend? ? rng.rand(1..3) : rng.rand(3..8)
      when "Budget Variance Review" then day.on_weekend? ? 0 : rng.rand(1..(day.day <= 4 ? 6 : 3))
      when "Purchase Order Follow-up" then day.on_weekend? ? 0 : rng.rand(1..4)
      else offset < 3 ? 1 : rng.rand(1..3)
      end
      Array.new(count) do |i|
        minute = worker.name == "Store Replenishment" && offset < 3 ? [56,51,67][offset] : rng.rand(0..55)
        Time.utc(day.year, day.month, day.day, 7+i) + minute.minutes
      end.reverse
    end
    times.reverse_each.with_index do |time, i|
      item = i.zero? ? example : example.dup
      item.created_at = time
      item.updated_at = time + rng.rand(450..3400) / 1000.0
      item.save!
    end
  end

  chat = Assistant::Chat.create!(user:, workspace:)
  [orders.operation, orders, shipments, follow_up].each { |subject| chat.context_items.create!(subject:) }
  chat.messages.create!(role: "user", content: "Which suppliers should I call first this morning?")
  reply = chat.messages.create!(role: "assistant")
  calls = [
    ["load_skill", {skill: "sheets"}, "Sheets"],
    ["list_records", {sheet: orders.name}, {total: orders.records.count}],
    ["list_records", {sheet: shipments.name}, {total: shipments.records.count}],
    ["load_skill", {skill: "workers"}, "Workers"],
    ["list_runs", {worker: follow_up.name, limit: 1}, {runs: [late]}]
  ]
  calls.each do |name, arguments, value|
    call = reply.ruby_llm_tool_calls.create!(tool_call_id: SecureRandom.uuid, name:, arguments:)
    result = chat.messages.create!(role: "tool", content: value.to_json)
    call.update!(result:)
  end
  chat.messages.create!(role: "assistant", content: <<~TEXT)
    **Call Vilkas Textiles first.** Their 300 MOLN cushion covers were due in Tampere on 6 December. That’s five days late.

    **Then call Nordved Trä.** The VIDE sideboards are four days late and worth €30,405.60.
  TEXT
  chat.messages.create!(role: "user", content: "What should I ask Vilkas?")
  chat.messages.create!(role: "assistant", content: "Quote **PO-2026-04139** and ask how many covers can arrive by Monday. If they can ship only part of the order, get a date for the rest.")
  membership.update!(current_chat: chat)
end

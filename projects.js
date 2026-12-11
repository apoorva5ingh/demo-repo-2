const projects=[
  {
    "slug": "calculator-ledger",
    "title": "Calculator Ledger",
    "level": "minor",
    "category": "Desktop/Utility",
    "description": "Compute a bill with tax and preserve calculation history.",
    "abstract": "Compute a bill with tax and preserve calculation history. This reference implementation runs in a browser and is designed for inspection, testing and extension.",
    "tech": [
      "HTML",
      "CSS",
      "JavaScript"
    ],
    "difficulty": 1,
    "duration": "1–2 weeks",
    "team": 1,
    "year": 2026,
    "objectives": [
      "Implement total with tax with validated inputs.",
      "Verify typical and boundary cases.",
      "Explain and customize the source."
    ],
    "features": [
      "Inputs: Amount,Tax percent",
      "Output: Total with tax",
      "Local history, reset and export"
    ],
    "labels": [
      "Amount",
      "Tax percent"
    ],
    "defaults": [
      "120",
      "18"
    ],
    "operation": "a*(1+b/100)",
    "result": "Total with tax"
  },
  {
    "slug": "typing-sprint",
    "title": "Typing Sprint",
    "level": "minor",
    "category": "Games",
    "description": "Measure words per minute from elapsed seconds.",
    "abstract": "Measure words per minute from elapsed seconds. This reference implementation runs in a browser and is designed for inspection, testing and extension.",
    "tech": [
      "HTML",
      "CSS",
      "JavaScript"
    ],
    "difficulty": 2,
    "duration": "1–2 weeks",
    "team": 1,
    "year": 2026,
    "objectives": [
      "Implement words per minute with validated inputs.",
      "Verify typical and boundary cases.",
      "Explain and customize the source."
    ],
    "features": [
      "Inputs: Typed words,Seconds",
      "Output: Words per minute",
      "Local history, reset and export"
    ],
    "labels": [
      "Typed words",
      "Seconds"
    ],
    "defaults": [
      "45",
      "60"
    ],
    "operation": "a*60/Math.max(b,1)",
    "result": "Words per minute"
  },
  {
    "slug": "weather-comfort-lab",
    "title": "Weather Comfort Lab",
    "level": "minor",
    "category": "Web Development",
    "description": "Explore an illustrative weather comfort index from manual observations.",
    "abstract": "Explore an illustrative weather comfort index from manual observations. This reference implementation runs in a browser and is designed for inspection, testing and extension.",
    "tech": [
      "HTML",
      "CSS",
      "JavaScript"
    ],
    "difficulty": 1,
    "duration": "1–2 weeks",
    "team": 1,
    "year": 2026,
    "objectives": [
      "Implement illustrative comfort index with validated inputs.",
      "Verify typical and boundary cases.",
      "Explain and customize the source."
    ],
    "features": [
      "Inputs: Temperature C,Humidity percent",
      "Output: Illustrative comfort index",
      "Local history, reset and export"
    ],
    "labels": [
      "Temperature C",
      "Humidity percent"
    ],
    "defaults": [
      "30",
      "60"
    ],
    "operation": "a+0.05*b",
    "result": "Illustrative comfort index"
  },
  {
    "slug": "grade-point-calculator",
    "title": "Grade Point Calculator",
    "level": "minor",
    "category": "Web Development",
    "description": "Calculate a weighted course grade from two assessments.",
    "abstract": "Calculate a weighted course grade from two assessments. This reference implementation runs in a browser and is designed for inspection, testing and extension.",
    "tech": [
      "HTML",
      "CSS",
      "JavaScript"
    ],
    "difficulty": 2,
    "duration": "1–2 weeks",
    "team": 1,
    "year": 2026,
    "objectives": [
      "Implement weighted grade with validated inputs.",
      "Verify typical and boundary cases.",
      "Explain and customize the source."
    ],
    "features": [
      "Inputs: Exam percent,Coursework percent",
      "Output: Weighted grade",
      "Local history, reset and export"
    ],
    "labels": [
      "Exam percent",
      "Coursework percent"
    ],
    "defaults": [
      "80",
      "90"
    ],
    "operation": "0.7*a+0.3*b",
    "result": "Weighted grade"
  },
  {
    "slug": "ohm-law-bench",
    "title": "Ohm Law Bench",
    "level": "minor",
    "category": "Mechanical/Civil/Electrical",
    "description": "Explore voltage and resistance relationships in a simple DC circuit.",
    "abstract": "Explore voltage and resistance relationships in a simple DC circuit. This reference implementation runs in a browser and is designed for inspection, testing and extension.",
    "tech": [
      "HTML",
      "CSS",
      "JavaScript"
    ],
    "difficulty": 1,
    "duration": "1–2 weeks",
    "team": 1,
    "year": 2026,
    "objectives": [
      "Implement current a with validated inputs.",
      "Verify typical and boundary cases.",
      "Explain and customize the source."
    ],
    "features": [
      "Inputs: Voltage V,Resistance ohm",
      "Output: Current A",
      "Local history, reset and export"
    ],
    "labels": [
      "Voltage V",
      "Resistance ohm"
    ],
    "defaults": [
      "12",
      "6"
    ],
    "operation": "a/Math.max(b,0.001)",
    "result": "Current A"
  },
  {
    "slug": "password-length-lab",
    "title": "Password Length Lab",
    "level": "minor",
    "category": "Cybersecurity",
    "description": "Estimate search-space entropy for a uniformly random password.",
    "abstract": "Estimate search-space entropy for a uniformly random password. This reference implementation runs in a browser and is designed for inspection, testing and extension.",
    "tech": [
      "HTML",
      "CSS",
      "JavaScript"
    ],
    "difficulty": 2,
    "duration": "1–2 weeks",
    "team": 1,
    "year": 2026,
    "objectives": [
      "Implement entropy bits with validated inputs.",
      "Verify typical and boundary cases.",
      "Explain and customize the source."
    ],
    "features": [
      "Inputs: Length,Alphabet size",
      "Output: Entropy bits",
      "Local history, reset and export"
    ],
    "labels": [
      "Length",
      "Alphabet size"
    ],
    "defaults": [
      "14",
      "62"
    ],
    "operation": "a*Math.log2(Math.max(2,b))",
    "result": "Entropy bits"
  },
  {
    "slug": "savings-goal",
    "title": "Savings Goal",
    "level": "minor",
    "category": "Management/Commerce",
    "description": "Calculate how many months a savings target requires.",
    "abstract": "Calculate how many months a savings target requires. This reference implementation runs in a browser and is designed for inspection, testing and extension.",
    "tech": [
      "HTML",
      "CSS",
      "JavaScript"
    ],
    "difficulty": 1,
    "duration": "1–2 weeks",
    "team": 1,
    "year": 2026,
    "objectives": [
      "Implement months with validated inputs.",
      "Verify typical and boundary cases.",
      "Explain and customize the source."
    ],
    "features": [
      "Inputs: Goal,Monthly saving",
      "Output: Months",
      "Local history, reset and export"
    ],
    "labels": [
      "Goal",
      "Monthly saving"
    ],
    "defaults": [
      "12000",
      "1000"
    ],
    "operation": "Math.ceil(a/Math.max(b,0.01))",
    "result": "Months"
  },
  {
    "slug": "bmi-arithmetic-lab",
    "title": "BMI Arithmetic Lab",
    "level": "minor",
    "category": "Mobile Apps",
    "description": "Demonstrate a numerical index formula without health interpretation.",
    "abstract": "Demonstrate a numerical index formula without health interpretation. This reference implementation runs in a browser and is designed for inspection, testing and extension.",
    "tech": [
      "HTML",
      "CSS",
      "JavaScript"
    ],
    "difficulty": 2,
    "duration": "1–2 weeks",
    "team": 1,
    "year": 2026,
    "objectives": [
      "Implement bmi arithmetic only with validated inputs.",
      "Verify typical and boundary cases.",
      "Explain and customize the source."
    ],
    "features": [
      "Inputs: Mass kg,Height m",
      "Output: BMI arithmetic only",
      "Local history, reset and export"
    ],
    "labels": [
      "Mass kg",
      "Height m"
    ],
    "defaults": [
      "65",
      "1.7"
    ],
    "operation": "a/Math.max(b*b,0.001)",
    "result": "BMI arithmetic only"
  },
  {
    "slug": "binary-place-value",
    "title": "Binary Place Value",
    "level": "minor",
    "category": "Desktop/Utility",
    "description": "Convert a nonnegative integer into binary.",
    "abstract": "Convert a nonnegative integer into binary. This reference implementation runs in a browser and is designed for inspection, testing and extension.",
    "tech": [
      "HTML",
      "CSS",
      "JavaScript"
    ],
    "difficulty": 1,
    "duration": "1–2 weeks",
    "team": 1,
    "year": 2026,
    "objectives": [
      "Implement binary with validated inputs.",
      "Verify typical and boundary cases.",
      "Explain and customize the source."
    ],
    "features": [
      "Inputs: Integer,Unused",
      "Output: Binary",
      "Local history, reset and export"
    ],
    "labels": [
      "Integer",
      "Unused"
    ],
    "defaults": [
      "42",
      "0"
    ],
    "operation": "Math.floor(Math.max(0,a)).toString(2)",
    "result": "Binary"
  },
  {
    "slug": "paint-area-estimator",
    "title": "Paint Area Estimator",
    "level": "minor",
    "category": "Mechanical/Civil/Electrical",
    "description": "Estimate paint needed for wall area from coverage.",
    "abstract": "Estimate paint needed for wall area from coverage. This reference implementation runs in a browser and is designed for inspection, testing and extension.",
    "tech": [
      "HTML",
      "CSS",
      "JavaScript"
    ],
    "difficulty": 2,
    "duration": "1–2 weeks",
    "team": 1,
    "year": 2026,
    "objectives": [
      "Implement litres per coat with validated inputs.",
      "Verify typical and boundary cases.",
      "Explain and customize the source."
    ],
    "features": [
      "Inputs: Area m2,Coverage m2 per litre",
      "Output: Litres per coat",
      "Local history, reset and export"
    ],
    "labels": [
      "Area m2",
      "Coverage m2 per litre"
    ],
    "defaults": [
      "35",
      "10"
    ],
    "operation": "a/Math.max(b,0.01)",
    "result": "Litres per coat"
  },
  {
    "slug": "latency-budget",
    "title": "Latency Budget",
    "level": "minor",
    "category": "Cloud/DevOps",
    "description": "Calculate remaining service latency budget.",
    "abstract": "Calculate remaining service latency budget. This reference implementation runs in a browser and is designed for inspection, testing and extension.",
    "tech": [
      "HTML",
      "CSS",
      "JavaScript"
    ],
    "difficulty": 1,
    "duration": "1–2 weeks",
    "team": 1,
    "year": 2026,
    "objectives": [
      "Implement remaining ms with validated inputs.",
      "Verify typical and boundary cases.",
      "Explain and customize the source."
    ],
    "features": [
      "Inputs: Target ms,Observed ms",
      "Output: Remaining ms",
      "Local history, reset and export"
    ],
    "labels": [
      "Target ms",
      "Observed ms"
    ],
    "defaults": [
      "200",
      "135"
    ],
    "operation": "a-b",
    "result": "Remaining ms"
  },
  {
    "slug": "dice-probability",
    "title": "Dice Probability",
    "level": "minor",
    "category": "Data Science",
    "description": "Calculate probability of a specified face occurring at least once.",
    "abstract": "Calculate probability of a specified face occurring at least once. This reference implementation runs in a browser and is designed for inspection, testing and extension.",
    "tech": [
      "HTML",
      "CSS",
      "JavaScript"
    ],
    "difficulty": 2,
    "duration": "1–2 weeks",
    "team": 1,
    "year": 2026,
    "objectives": [
      "Implement probability with validated inputs.",
      "Verify typical and boundary cases.",
      "Explain and customize the source."
    ],
    "features": [
      "Inputs: Throws,Dice faces",
      "Output: Probability",
      "Local history, reset and export"
    ],
    "labels": [
      "Throws",
      "Dice faces"
    ],
    "defaults": [
      "3",
      "6"
    ],
    "operation": "1-Math.pow(1-1/Math.max(2,b),Math.floor(Math.max(0,a)))",
    "result": "Probability"
  },
  {
    "slug": "library-circulation",
    "title": "Library Circulation",
    "level": "mini",
    "category": "Web Development",
    "description": "Maintain a local collection of books and track issue and return states.",
    "abstract": "Maintain a local collection of books and track issue and return states. This reference implementation runs in a browser and is designed for inspection, testing and extension.",
    "tech": [
      "HTML",
      "CSS",
      "JavaScript"
    ],
    "difficulty": 3,
    "duration": "1–2 months",
    "team": 2,
    "year": 2026,
    "objectives": [
      "Implement circulation records with validated inputs.",
      "Verify typical and boundary cases.",
      "Explain and customize the source."
    ],
    "features": [
      "Inputs: Book title,Borrower",
      "Output: Circulation records",
      "Local history, reset and export"
    ],
    "labels": [
      "Book title",
      "Borrower"
    ],
    "defaults": [
      "Algorithms",
      "Reader A"
    ],
    "operation": "records",
    "result": "Circulation records"
  },
  {
    "slug": "expense-notebook",
    "title": "Expense Notebook",
    "level": "mini",
    "category": "Management/Commerce",
    "description": "Capture expenses by category and calculate total.",
    "abstract": "Capture expenses by category and calculate total. This reference implementation runs in a browser and is designed for inspection, testing and extension.",
    "tech": [
      "HTML",
      "CSS",
      "JavaScript"
    ],
    "difficulty": 3,
    "duration": "1–2 months",
    "team": 2,
    "year": 2026,
    "objectives": [
      "Implement total expenditure with validated inputs.",
      "Verify typical and boundary cases.",
      "Explain and customize the source."
    ],
    "features": [
      "Inputs: Category,Amount",
      "Output: Total expenditure",
      "Local history, reset and export"
    ],
    "labels": [
      "Category",
      "Amount"
    ],
    "defaults": [
      "Travel",
      "125"
    ],
    "operation": "sum",
    "result": "Total expenditure"
  },
  {
    "slug": "study-planner",
    "title": "Study Planner",
    "level": "mini",
    "category": "Mobile Apps",
    "description": "Maintain assignments, deadlines and completion status.",
    "abstract": "Maintain assignments, deadlines and completion status. This reference implementation runs in a browser and is designed for inspection, testing and extension.",
    "tech": [
      "HTML",
      "CSS",
      "JavaScript"
    ],
    "difficulty": 3,
    "duration": "1–2 months",
    "team": 2,
    "year": 2026,
    "objectives": [
      "Implement study tasks with validated inputs.",
      "Verify typical and boundary cases.",
      "Explain and customize the source."
    ],
    "features": [
      "Inputs: Assignment,Due date",
      "Output: Study tasks",
      "Local history, reset and export"
    ],
    "labels": [
      "Assignment",
      "Due date"
    ],
    "defaults": [
      "Networks",
      "2027-01-15"
    ],
    "operation": "records",
    "result": "Study tasks"
  },
  {
    "slug": "sensor-logbook",
    "title": "Sensor Logbook",
    "level": "mini",
    "category": "IoT/Embedded",
    "description": "Record simulated sensor readings and compute average.",
    "abstract": "Record simulated sensor readings and compute average. This reference implementation runs in a browser and is designed for inspection, testing and extension.",
    "tech": [
      "HTML",
      "CSS",
      "JavaScript"
    ],
    "difficulty": 3,
    "duration": "1–2 months",
    "team": 2,
    "year": 2026,
    "objectives": [
      "Implement mean reading with validated inputs.",
      "Verify typical and boundary cases.",
      "Explain and customize the source."
    ],
    "features": [
      "Inputs: Sensor,Reading",
      "Output: Mean reading",
      "Local history, reset and export"
    ],
    "labels": [
      "Sensor",
      "Reading"
    ],
    "defaults": [
      "Temperature",
      "24"
    ],
    "operation": "average",
    "result": "Mean reading"
  },
  {
    "slug": "inventory-ledger",
    "title": "Inventory Ledger",
    "level": "mini",
    "category": "Management/Commerce",
    "description": "Record stock adjustments and compute aggregate quantities.",
    "abstract": "Record stock adjustments and compute aggregate quantities. This reference implementation runs in a browser and is designed for inspection, testing and extension.",
    "tech": [
      "HTML",
      "CSS",
      "JavaScript"
    ],
    "difficulty": 3,
    "duration": "1–2 months",
    "team": 2,
    "year": 2026,
    "objectives": [
      "Implement net stock with validated inputs.",
      "Verify typical and boundary cases.",
      "Explain and customize the source."
    ],
    "features": [
      "Inputs: Item,Quantity change",
      "Output: Net stock",
      "Local history, reset and export"
    ],
    "labels": [
      "Item",
      "Quantity change"
    ],
    "defaults": [
      "Notebook",
      "12"
    ],
    "operation": "sum",
    "result": "Net stock"
  },
  {
    "slug": "incident-triage-board",
    "title": "Incident Triage Board",
    "level": "mini",
    "category": "Cybersecurity",
    "description": "Record synthetic security alerts and investigation status.",
    "abstract": "Record synthetic security alerts and investigation status. This reference implementation runs in a browser and is designed for inspection, testing and extension.",
    "tech": [
      "HTML",
      "CSS",
      "JavaScript"
    ],
    "difficulty": 3,
    "duration": "1–2 months",
    "team": 2,
    "year": 2026,
    "objectives": [
      "Implement incident queue with validated inputs.",
      "Verify typical and boundary cases.",
      "Explain and customize the source."
    ],
    "features": [
      "Inputs: Alert,Priority",
      "Output: Incident queue",
      "Local history, reset and export"
    ],
    "labels": [
      "Alert",
      "Priority"
    ],
    "defaults": [
      "Failed login",
      "High"
    ],
    "operation": "records",
    "result": "Incident queue"
  },
  {
    "slug": "quiz-scorebook",
    "title": "Quiz Scorebook",
    "level": "mini",
    "category": "Games",
    "description": "Keep scores and calculate mean performance.",
    "abstract": "Keep scores and calculate mean performance. This reference implementation runs in a browser and is designed for inspection, testing and extension.",
    "tech": [
      "HTML",
      "CSS",
      "JavaScript"
    ],
    "difficulty": 3,
    "duration": "1–2 months",
    "team": 2,
    "year": 2026,
    "objectives": [
      "Implement average score with validated inputs.",
      "Verify typical and boundary cases.",
      "Explain and customize the source."
    ],
    "features": [
      "Inputs: Player,Score",
      "Output: Average score",
      "Local history, reset and export"
    ],
    "labels": [
      "Player",
      "Score"
    ],
    "defaults": [
      "Player A",
      "80"
    ],
    "operation": "average",
    "result": "Average score"
  },
  {
    "slug": "contact-directory",
    "title": "Contact Directory",
    "level": "mini",
    "category": "Desktop/Utility",
    "description": "Maintain a local searchable directory using fictional contacts.",
    "abstract": "Maintain a local searchable directory using fictional contacts. This reference implementation runs in a browser and is designed for inspection, testing and extension.",
    "tech": [
      "HTML",
      "CSS",
      "JavaScript"
    ],
    "difficulty": 3,
    "duration": "1–2 months",
    "team": 2,
    "year": 2026,
    "objectives": [
      "Implement directory with validated inputs.",
      "Verify typical and boundary cases.",
      "Explain and customize the source."
    ],
    "features": [
      "Inputs: Name,Reference",
      "Output: Directory",
      "Local history, reset and export"
    ],
    "labels": [
      "Name",
      "Reference"
    ],
    "defaults": [
      "Demo person",
      "Team A"
    ],
    "operation": "records",
    "result": "Directory"
  },
  {
    "slug": "energy-meter-journal",
    "title": "Energy Meter Journal",
    "level": "mini",
    "category": "Mechanical/Civil/Electrical",
    "description": "Record energy readings and calculate cumulative consumption.",
    "abstract": "Record energy readings and calculate cumulative consumption. This reference implementation runs in a browser and is designed for inspection, testing and extension.",
    "tech": [
      "HTML",
      "CSS",
      "JavaScript"
    ],
    "difficulty": 3,
    "duration": "1–2 months",
    "team": 2,
    "year": 2026,
    "objectives": [
      "Implement total kwh with validated inputs.",
      "Verify typical and boundary cases.",
      "Explain and customize the source."
    ],
    "features": [
      "Inputs: Meter,Energy kWh",
      "Output: Total kWh",
      "Local history, reset and export"
    ],
    "labels": [
      "Meter",
      "Energy kWh"
    ],
    "defaults": [
      "Lab",
      "3.4"
    ],
    "operation": "sum",
    "result": "Total kWh"
  },
  {
    "slug": "deployment-register",
    "title": "Deployment Register",
    "level": "mini",
    "category": "Cloud/DevOps",
    "description": "Log service releases with status and version.",
    "abstract": "Log service releases with status and version. This reference implementation runs in a browser and is designed for inspection, testing and extension.",
    "tech": [
      "HTML",
      "CSS",
      "JavaScript"
    ],
    "difficulty": 3,
    "duration": "1–2 months",
    "team": 2,
    "year": 2026,
    "objectives": [
      "Implement release register with validated inputs.",
      "Verify typical and boundary cases.",
      "Explain and customize the source."
    ],
    "features": [
      "Inputs: Service,Version",
      "Output: Release register",
      "Local history, reset and export"
    ],
    "labels": [
      "Service",
      "Version"
    ],
    "defaults": [
      "Catalogue",
      "v1.0"
    ],
    "operation": "records",
    "result": "Release register"
  },
  {
    "slug": "survey-analyzer",
    "title": "Survey Analyzer",
    "level": "mini",
    "category": "Data Science",
    "description": "Store numeric survey answers and calculate average response.",
    "abstract": "Store numeric survey answers and calculate average response. This reference implementation runs in a browser and is designed for inspection, testing and extension.",
    "tech": [
      "HTML",
      "CSS",
      "JavaScript"
    ],
    "difficulty": 3,
    "duration": "1–2 months",
    "team": 2,
    "year": 2026,
    "objectives": [
      "Implement mean rating with validated inputs.",
      "Verify typical and boundary cases.",
      "Explain and customize the source."
    ],
    "features": [
      "Inputs: Question,Rating",
      "Output: Mean rating",
      "Local history, reset and export"
    ],
    "labels": [
      "Question",
      "Rating"
    ],
    "defaults": [
      "Usability",
      "4"
    ],
    "operation": "average",
    "result": "Mean rating"
  },
  {
    "slug": "recipe-cost-ledger",
    "title": "Recipe Cost Ledger",
    "level": "mini",
    "category": "Mobile Apps",
    "description": "Record ingredient costs and compute a recipe budget.",
    "abstract": "Record ingredient costs and compute a recipe budget. This reference implementation runs in a browser and is designed for inspection, testing and extension.",
    "tech": [
      "HTML",
      "CSS",
      "JavaScript"
    ],
    "difficulty": 3,
    "duration": "1–2 months",
    "team": 2,
    "year": 2026,
    "objectives": [
      "Implement recipe cost with validated inputs.",
      "Verify typical and boundary cases.",
      "Explain and customize the source."
    ],
    "features": [
      "Inputs: Ingredient,Cost",
      "Output: Recipe cost",
      "Local history, reset and export"
    ],
    "labels": [
      "Ingredient",
      "Cost"
    ],
    "defaults": [
      "Rice",
      "40"
    ],
    "operation": "sum",
    "result": "Recipe cost"
  },
  {
    "slug": "resume-skills-matcher",
    "title": "Resume Skills Matcher",
    "level": "major",
    "category": "AI/ML",
    "description": "Prototype transparent keyword matching of a fictional resume against role requirements; no hiring decisions.",
    "abstract": "Prototype transparent keyword matching of a fictional resume against role requirements; no hiring decisions. This reference implementation runs in a browser and is designed for inspection, testing and extension.",
    "tech": [
      "HTML",
      "CSS",
      "JavaScript"
    ],
    "difficulty": 4,
    "duration": "4–6 months (extension target)",
    "team": 4,
    "year": 2026,
    "objectives": [
      "Implement keyword coverage with validated inputs.",
      "Verify typical and boundary cases.",
      "Extend the prototype into a tested multi-user capstone."
    ],
    "features": [
      "Inputs: Required skills,Resume skills",
      "Output: Keyword coverage",
      "Local history, reset and export"
    ],
    "labels": [
      "Required skills",
      "Resume skills"
    ],
    "defaults": [
      "python sql git",
      "python git linux"
    ],
    "operation": "match",
    "result": "Keyword coverage"
  },
  {
    "slug": "campus-attendance-register",
    "title": "Campus Attendance Register",
    "level": "major",
    "category": "Web Development",
    "description": "Prototype course attendance workflows using fictional identifiers and status tracking.",
    "abstract": "Prototype course attendance workflows using fictional identifiers and status tracking. This reference implementation runs in a browser and is designed for inspection, testing and extension.",
    "tech": [
      "HTML",
      "CSS",
      "JavaScript"
    ],
    "difficulty": 4,
    "duration": "4–6 months (extension target)",
    "team": 4,
    "year": 2026,
    "objectives": [
      "Implement attendance register with validated inputs.",
      "Verify typical and boundary cases.",
      "Extend the prototype into a tested multi-user capstone."
    ],
    "features": [
      "Inputs: Student ID,Course",
      "Output: Attendance register",
      "Local history, reset and export"
    ],
    "labels": [
      "Student ID",
      "Course"
    ],
    "defaults": [
      "S001",
      "Networks"
    ],
    "operation": "records",
    "result": "Attendance register"
  },
  {
    "slug": "hospital-appointment-queue",
    "title": "Hospital Appointment Queue",
    "level": "major",
    "category": "Web Development",
    "description": "Prototype appointment scheduling with fictional IDs; no medical information.",
    "abstract": "Prototype appointment scheduling with fictional IDs; no medical information. This reference implementation runs in a browser and is designed for inspection, testing and extension.",
    "tech": [
      "HTML",
      "CSS",
      "JavaScript"
    ],
    "difficulty": 4,
    "duration": "4–6 months (extension target)",
    "team": 4,
    "year": 2026,
    "objectives": [
      "Implement appointments with validated inputs.",
      "Verify typical and boundary cases.",
      "Extend the prototype into a tested multi-user capstone."
    ],
    "features": [
      "Inputs: Appointment ID,Time slot",
      "Output: Appointments",
      "Local history, reset and export"
    ],
    "labels": [
      "Appointment ID",
      "Time slot"
    ],
    "defaults": [
      "A001",
      "10:00"
    ],
    "operation": "records",
    "result": "Appointments"
  },
  {
    "slug": "audit-hash-chain",
    "title": "Audit Hash Chain",
    "level": "major",
    "category": "Blockchain",
    "description": "Build a demonstration hash chain using browser SHA-256 digests.",
    "abstract": "Build a demonstration hash chain using browser SHA-256 digests. This reference implementation runs in a browser and is designed for inspection, testing and extension.",
    "tech": [
      "HTML",
      "CSS",
      "JavaScript",
      "Web Crypto"
    ],
    "difficulty": 4,
    "duration": "4–6 months (extension target)",
    "team": 4,
    "year": 2026,
    "objectives": [
      "Implement hash chain with validated inputs.",
      "Verify typical and boundary cases.",
      "Extend the prototype into a tested multi-user capstone."
    ],
    "features": [
      "Inputs: Event,Reference",
      "Output: Hash chain",
      "Local history, reset and export"
    ],
    "labels": [
      "Event",
      "Reference"
    ],
    "defaults": [
      "Asset transfer",
      "Demo 01"
    ],
    "operation": "hash",
    "result": "Hash chain"
  },
  {
    "slug": "crop-observation-register",
    "title": "Crop Observation Register",
    "level": "major",
    "category": "IoT/Embedded",
    "description": "Prototype a field observation and review workflow; no disease diagnosis.",
    "abstract": "Prototype a field observation and review workflow; no disease diagnosis. This reference implementation runs in a browser and is designed for inspection, testing and extension.",
    "tech": [
      "HTML",
      "CSS",
      "JavaScript"
    ],
    "difficulty": 4,
    "duration": "4–6 months (extension target)",
    "team": 4,
    "year": 2026,
    "objectives": [
      "Implement field observations with validated inputs.",
      "Verify typical and boundary cases.",
      "Extend the prototype into a tested multi-user capstone."
    ],
    "features": [
      "Inputs: Plot ID,Observation",
      "Output: Field observations",
      "Local history, reset and export"
    ],
    "labels": [
      "Plot ID",
      "Observation"
    ],
    "defaults": [
      "P01",
      "Leaf spots observed"
    ],
    "operation": "records",
    "result": "Field observations"
  },
  {
    "slug": "traffic-capacity-lab",
    "title": "Traffic Capacity Lab",
    "level": "major",
    "category": "Mechanical/Civil/Electrical",
    "description": "Explore simplified road capacity from vehicle headway and lane counts.",
    "abstract": "Explore simplified road capacity from vehicle headway and lane counts. This reference implementation runs in a browser and is designed for inspection, testing and extension.",
    "tech": [
      "HTML",
      "CSS",
      "JavaScript"
    ],
    "difficulty": 4,
    "duration": "4–6 months (extension target)",
    "team": 4,
    "year": 2026,
    "objectives": [
      "Implement vehicles per hour (idealized) with validated inputs.",
      "Verify typical and boundary cases.",
      "Extend the prototype into a tested multi-user capstone."
    ],
    "features": [
      "Inputs: Headway seconds,Lanes",
      "Output: Vehicles per hour (idealized)",
      "Local history, reset and export"
    ],
    "labels": [
      "Headway seconds",
      "Lanes"
    ],
    "defaults": [
      "2",
      "2"
    ],
    "operation": "3600*Math.max(0,b)/Math.max(0.1,a)",
    "result": "Vehicles per hour (idealized)"
  },
  {
    "slug": "network-risk-register",
    "title": "Network Risk Register",
    "level": "major",
    "category": "Cybersecurity",
    "description": "Track fictional asset risks and aggregate numeric risk scores.",
    "abstract": "Track fictional asset risks and aggregate numeric risk scores. This reference implementation runs in a browser and is designed for inspection, testing and extension.",
    "tech": [
      "HTML",
      "CSS",
      "JavaScript"
    ],
    "difficulty": 4,
    "duration": "4–6 months (extension target)",
    "team": 4,
    "year": 2026,
    "objectives": [
      "Implement aggregate score with validated inputs.",
      "Verify typical and boundary cases.",
      "Extend the prototype into a tested multi-user capstone."
    ],
    "features": [
      "Inputs: Asset and scenario,Risk score",
      "Output: Aggregate score",
      "Local history, reset and export"
    ],
    "labels": [
      "Asset and scenario",
      "Risk score"
    ],
    "defaults": [
      "Lab server",
      "12"
    ],
    "operation": "sum",
    "result": "Aggregate score"
  },
  {
    "slug": "solar-yield-planner",
    "title": "Solar Yield Planner",
    "level": "major",
    "category": "IoT/Embedded",
    "description": "Estimate idealized solar energy yield from array power and peak sun hours.",
    "abstract": "Estimate idealized solar energy yield from array power and peak sun hours. This reference implementation runs in a browser and is designed for inspection, testing and extension.",
    "tech": [
      "HTML",
      "CSS",
      "JavaScript"
    ],
    "difficulty": 4,
    "duration": "4–6 months (extension target)",
    "team": 4,
    "year": 2026,
    "objectives": [
      "Implement estimated daily kwh with validated inputs.",
      "Verify typical and boundary cases.",
      "Extend the prototype into a tested multi-user capstone."
    ],
    "features": [
      "Inputs: Array kW,Peak sun hours",
      "Output: Estimated daily kWh",
      "Local history, reset and export"
    ],
    "labels": [
      "Array kW",
      "Peak sun hours"
    ],
    "defaults": [
      "4",
      "5"
    ],
    "operation": "a*b*0.8",
    "result": "Estimated daily kWh"
  },
  {
    "slug": "retail-demand-lab",
    "title": "Retail Demand Lab",
    "level": "major",
    "category": "Data Science",
    "description": "Record observations and estimate next period with last three observations.",
    "abstract": "Record observations and estimate next period with last three observations. This reference implementation runs in a browser and is designed for inspection, testing and extension.",
    "tech": [
      "HTML",
      "CSS",
      "JavaScript"
    ],
    "difficulty": 4,
    "duration": "4–6 months (extension target)",
    "team": 4,
    "year": 2026,
    "objectives": [
      "Implement moving-average forecast with validated inputs.",
      "Verify typical and boundary cases.",
      "Extend the prototype into a tested multi-user capstone."
    ],
    "features": [
      "Inputs: Period,Units sold",
      "Output: Moving-average forecast",
      "Local history, reset and export"
    ],
    "labels": [
      "Period",
      "Units sold"
    ],
    "defaults": [
      "Week 1",
      "42"
    ],
    "operation": "forecast",
    "result": "Moving-average forecast"
  },
  {
    "slug": "service-reliability-lab",
    "title": "Service Reliability Lab",
    "level": "major",
    "category": "Cloud/DevOps",
    "description": "Model service error budget from request volume and reliability target.",
    "abstract": "Model service error budget from request volume and reliability target. This reference implementation runs in a browser and is designed for inspection, testing and extension.",
    "tech": [
      "HTML",
      "CSS",
      "JavaScript"
    ],
    "difficulty": 4,
    "duration": "4–6 months (extension target)",
    "team": 4,
    "year": 2026,
    "objectives": [
      "Implement allowed failed requests with validated inputs.",
      "Verify typical and boundary cases.",
      "Extend the prototype into a tested multi-user capstone."
    ],
    "features": [
      "Inputs: Requests,Target availability percent",
      "Output: Allowed failed requests",
      "Local history, reset and export"
    ],
    "labels": [
      "Requests",
      "Target availability percent"
    ],
    "defaults": [
      "100000",
      "99.9"
    ],
    "operation": "a*(1-Math.min(100,Math.max(0,b))/100)",
    "result": "Allowed failed requests"
  },
  {
    "slug": "campus-resource-booking",
    "title": "Campus Resource Booking",
    "level": "major",
    "category": "Mobile Apps",
    "description": "Prototype a resource booking register with local search and status changes.",
    "abstract": "Prototype a resource booking register with local search and status changes. This reference implementation runs in a browser and is designed for inspection, testing and extension.",
    "tech": [
      "HTML",
      "CSS",
      "JavaScript"
    ],
    "difficulty": 4,
    "duration": "4–6 months (extension target)",
    "team": 4,
    "year": 2026,
    "objectives": [
      "Implement bookings with validated inputs.",
      "Verify typical and boundary cases.",
      "Extend the prototype into a tested multi-user capstone."
    ],
    "features": [
      "Inputs: Resource,Time slot",
      "Output: Bookings",
      "Local history, reset and export"
    ],
    "labels": [
      "Resource",
      "Time slot"
    ],
    "defaults": [
      "Seminar room",
      "Monday 10:00"
    ],
    "operation": "records",
    "result": "Bookings"
  },
  {
    "slug": "microbusiness-cashflow",
    "title": "Microbusiness Cashflow",
    "level": "major",
    "category": "Management/Commerce",
    "description": "Record income and negative expense amounts and compute net cash flow.",
    "abstract": "Record income and negative expense amounts and compute net cash flow. This reference implementation runs in a browser and is designed for inspection, testing and extension.",
    "tech": [
      "HTML",
      "CSS",
      "JavaScript"
    ],
    "difficulty": 4,
    "duration": "4–6 months (extension target)",
    "team": 4,
    "year": 2026,
    "objectives": [
      "Implement net cash flow with validated inputs.",
      "Verify typical and boundary cases.",
      "Extend the prototype into a tested multi-user capstone."
    ],
    "features": [
      "Inputs: Transaction,Signed amount",
      "Output: Net cash flow",
      "Local history, reset and export"
    ],
    "labels": [
      "Transaction",
      "Signed amount"
    ],
    "defaults": [
      "Sale",
      "500"
    ],
    "operation": "sum",
    "result": "Net cash flow"
  }
];
function escape(s){return String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]))}
function demo(p){
 const record=['records','sum','average','forecast','hash'].includes(p.operation),numeric=!record&&p.operation!=='match';
 return `<!doctype html><html lang="en"><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>${escape(p.title)}</title><style>body{max-width:760px;margin:32px auto;padding:20px;background:#f4ecd8;color:#30241b;font:18px Georgia}input,button{padding:10px;margin:6px;font:inherit;max-width:95%}button{background:#2f4f3a;color:white}li{padding:8px;overflow-wrap:anywhere}output{display:block;padding:16px;border:double 4px #b8892b}label{display:block}</style><h1>${escape(p.title)}</h1><p>${escape(p.description)}</p><p>Educational prototype. Use synthetic data only. Records stay in this browser.</p><form id="f">${p.labels.map((l,i)=>`<label>${escape(l)} <input id="v${i}" ${numeric||record&&i===1&&['sum','average','forecast'].includes(p.operation)?'type="number" step="any"':'type="text"'} required maxlength="200" value="${escape(p.defaults[i])}"></label>`).join('')}<button>${record?'Add record':'Calculate'}</button></form><output id="out" aria-live="polite"></output><label>Search history <input id="search"></label><ul id="list"></ul><button id="export">Export JSON</button><button id="clear">Clear history</button><script>const p=${JSON.stringify(p).replace(/</g,'\\u003c')};const $=id=>document.getElementById(id);let rows=[];try{rows=JSON.parse(localStorage.getItem(p.slug)||'[]')}catch{};const save=()=>{try{localStorage.setItem(p.slug,JSON.stringify(rows))}catch{};render()};function render(){const q=$('search').value.toLowerCase();$('list').replaceChildren();for(const r of rows){if(!JSON.stringify(r).toLowerCase().includes(q))continue;const li=document.createElement('li');li.textContent=r.a+' | '+r.b+' | '+r.value+(r.done?' | Completed':'');if(p.operation!=='hash'){const btn=document.createElement('button');btn.textContent='Toggle status';btn.onclick=()=>{r.done=!r.done;save()};li.append(btn);const del=document.createElement('button');del.textContent='Remove';del.onclick=()=>{rows=rows.filter(x=>x!==r);save()};li.append(del)}$('list').append(li)}const nums=rows.map(r=>Number(r.b));let v=rows.at(-1)?.value??'No records';if(p.operation==='sum')v=nums.reduce((s,n)=>s+n,0);if(p.operation==='average')v=nums.length?nums.reduce((s,n)=>s+n,0)/nums.length:0;if(p.operation==='forecast'){const last=nums.slice(-3);v=last.length?last.reduce((s,n)=>s+n,0)/last.length:0}if(p.operation==='records')v=rows.length+' records';$('out').textContent=p.result+': '+(typeof v==='number'?Number(v.toFixed(4)):v)}$('f').onsubmit=async e=>{e.preventDefault();let a=$('v0').value.trim(),b=$('v1').value.trim(),value='Recorded';try{${numeric?`a=Number(a);b=Number(b);value=${p.operation};if(typeof value==='number'&&!Number.isFinite(value))throw Error('Input out of range');`:p.operation==='match'?`const t=s=>new Set(s.toLowerCase().split(/[^a-z0-9+#]+/).filter(Boolean));const req=[...t(a)],got=t(b);value=(100*req.filter(x=>got.has(x)).length/Math.max(1,req.length)).toFixed(1)+'% keyword match';`:p.operation==='hash'?`if(!crypto.subtle)throw Error('HTTPS required');const prev=rows.at(-1)?.value||'GENESIS';value=Array.from(new Uint8Array(await crypto.subtle.digest('SHA-256',new TextEncoder().encode(JSON.stringify([prev,a,b]))))).map(x=>x.toString(16).padStart(2,'0')).join('');`:''}rows.push({a,b,value,done:false});save()}catch(err){$('out').textContent=err.message}};$('search').oninput=render;$('clear').onclick=()=>{if(confirm('Clear all local records?')){rows=[];save()}};$('export').onclick=()=>{const url=URL.createObjectURL(new Blob([JSON.stringify(rows,null,2)],{type:'application/json'}));const a=document.createElement('a');a.href=url;a.download=p.slug+'.json';a.click();setTimeout(()=>URL.revokeObjectURL(url),1000)};render();</script></html>`
}
module.exports={projects,demo,escape};
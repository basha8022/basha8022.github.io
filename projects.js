// =========================================================================
// EDIT ONLY THIS FILE TO UPDATE YOUR LIVE PORTFOLIO WEBSITE
// 1. Never put double quotes (") inside text values. Use single quotes (').
// 2. Set published: true ONLY when a project's files are uploaded & ready.
// 3. After saving (Ctrl+S): git add . -> git commit -m "Update" -> git push
// =========================================================================

const PROFILE = {
    name: "Shaik Rahamath Basha",
    watermark: "basha8022",
    role: "B.Tech Mechanical Engineering @ MANIT Bhopal | Python, C++, CAD, Control Systems & Robotics",
    location: "India",
    availability: "Open to Summer 2027 Mechanical Design, CAD & Robotics Internships",
    bio: "Mechanical engineering undergraduate bridging parametric CAD (FreeCAD & SolidWorks), ISO STEP AP214 documentation, CoppeliaSim/MuJoCo physics simulations, Python engineering computations, and deterministic ESP32 C++ control firmware.",
    github: "https://github.com/basha8022",
    linkedin: "https://www.linkedin.com/in/shaik-rahamath-basha",
    resumeUrl: "",        // Put ./docs/resume.pdf when ready, else leave ""
    pdfPortfolio: "",     // Put ./docs/engineering_portfolio.pdf when ready, else leave ""
    skills: [
        "FreeCAD",
        "SolidWorks",
        "STEP AP214",
        "2D Drawings & GD&T",
        "URDF / MuJoCo",
        "CoppeliaSim",
        "Python (NumPy / SciPy / Control)",
        "C++ (ESP32 / PlatformIO)"
    ]
};

const HIGHLIGHTS = [
    {
        code: "01 // CAD & DFM",
        title: "Parametric Mechanical Design",
        desc: "Clean feature-tree assemblies in FreeCAD & SolidWorks with universal STEP AP214 exports, bearing fits, clearances, and manufacturable 2D drawings."
    },
    {
        code: "02 // SIM & DYNAMICS",
        title: "CAD-to-Physics Simulation",
        desc: "Validated solid mass and inertia tensors exported to URDF and simulated in CoppeliaSim (MuJoCo) with Python ZeroMQ closed-loop torque control."
    },
    {
        code: "03 // HARDWARE & C++",
        title: "Real-Time Control & HIL",
        desc: "Non-blocking ESP32 C++ firmware with failsafe watchdogs, structured serial framing, and Python telemetry analysis for timing jitter and saturation."
    }
];

const EDUCATION = [
    {
        degree: "B.Tech in Mechanical Engineering",
        institute: "Maulana Azad National Institute of Technology (MANIT), Bhopal",
        period: "2025 - 2029 (Expected)",
        details: "Core focus: Fluid Mechanics, Manufacturing Processes, Engineering Measurements, Kinematics & Dynamics of Machines, CAD, and Control Systems."
    },
    {
        degree: "CS50P: Introduction to Programming with Python",
        institute: "HarvardX (Completed Certification)",
        period: "Programming Foundation",
        details: "Applied Python for scientific computation, differential equation solving, serial hardware interfacing, and parametric CAD automation."
    }
];

// Categories allowed: "cad" | "assembly" | "robotics" | "embedded"
// defaultFinish for .glb 3D viewer: "al" (6061 Aluminum) | "steel" (Machined Steel) | "cad" (Original)
const PROJECTS = [
    {
        id: "CAD-01",
        published: true,
        category: "cad",
        title: "Clevis Pivot Mount & Pin Assembly (URDF Ready)",
        fileId: "01_simple_pendulum",
        defaultFinish: "al",
        hasRender: true,
        has3D: true,
        hasPdf: false,
        hasStep: true,
        tags: ["FreeCAD", "6061-T6 Al", "STEP AP214", "URDF Ready"],
        tools: "FreeCAD (STEP AP214)",
        materialMass: "6061-T6 Aluminum Clevis & Pin | Verified Mass & Inertia",
        manufacturing: "CNC Milled Clevis + Pin Joint Clearance",
        note: "Designed as a benchmark rigid-body pivot joint with verified center-of-mass and inertia properties for CoppeliaSim/MuJoCo pendulum control validation.",
        codeUrl: "",
        demoUrl: "",
        tutorialUrl: ""
    },
    {
        id: "ASM-01",
        published: true,
        category: "assembly",
        title: "Simple Pendulum Moving Assembly (Interactive URDF)",
        fileId: "simple_pendulum",
        urdfPkg: "simple_pendulum",
        urdfFile: "simple_pendulum.urdf",
        hasUrdfZip: true,
        hasRender: false,
        has3D: false,
        hasPdf: false,
        hasStep: false,
        tags: ["URDF Assembly", "Live Joint Sliders", "FreeCAD / SolidWorks", "Interactive Kinematics"],
        tools: "SolidWorks / FreeCAD URDF Package",
        materialMass: "Complete ROS/URDF Package | Verified Joint Axes & Meshes",
        manufacturing: "Live Browser Kinematics + Downloadable .ZIP Package",
        note: "Full URDF package with meshes, config, launch, and joint definitions. Drag the joint slider or click Auto-Move to test assembly motion directly in the browser.",
        codeUrl: "https://github.com/basha8022/basha8022.github.io/tree/main/urdf_models/simple_pendulum",
        demoUrl: "",
        tutorialUrl: ""
    },
    {
        id: "ASM-02",
        published: true,
        category: "assembly",
        title: "3 DOF Robotic Arm Moving Assembly (Interactive URDF)",
        fileId: "01_robot_arm",
        urdfPkg: "01_robot_arm",
        urdfFile: "c_01_robot_arm_description.urdf",
        hasUrdfZip: true,
        hasRender: false,
        has3D: false,
        hasPdf: false,
        hasStep: false,
        tags: ["URDF Assembly", "Live Joint Sliders", "FreeCAD / SolidWorks", "Interactive Kinematics"],
        tools: "SolidWorks / FreeCAD URDF Package",
        materialMass: "Complete ROS/URDF Package | Verified Joint Axes & Meshes",
        manufacturing: "Live Browser Kinematics + Downloadable .ZIP Package",
        note: "Full URDF package with meshes, config, launch, and joint definitions. Drag the joint slider or click Auto-Move to test assembly motion directly in the browser.",
        codeUrl: "https://github.com/basha8022/basha8022.github.io/tree/main/urdf_models/01_robot_arm",
        demoUrl: "",
        tutorialUrl: ""
    },
    {
        id: "CAD-02",
        published: true,
        category: "cad",
        title: "Simple part used in Machines",
        fileId: "part",
        defaultFinish: "al",
        hasRender: true,
        has3D: true,
        hasPdf: false,
        hasStep: true,
        tags: ["FreeCAD"],
        tools: "FreeCAD",
        materialMass: "Physical Prototype",
        manufacturing: "Our plant of basha8022",
        note: "just to see it working or not",
        codeUrl: "",
        demoUrl: "",
        tutorialUrl: ""
    },
    {
        id: "ROB-01",
        published: false,
        category: "robotics",
        title: "Torque-Controlled Manipulator (CoppeliaSim + Python)",
        fileId: "03_pendulum_torque_sim",
        defaultFinish: "cad",
        hasRender: false,
        has3D: false,
        hasPdf: false,
        hasStep: false,
        tags: ["URDF", "CoppeliaSim", "MuJoCo", "Python ZeroMQ"],
        tools: "URDF, CoppeliaSim (MuJoCo), Python ZeroMQ, NumPy",
        materialMass: "Closed-Loop PD + Gravity Compensation",
        manufacturing: "Simulation-to-Control Verification Pipeline",
        note: "Closed a real-time Python torque control loop via ZeroMQ tracking step targets with logged angle, velocity, and torque response plots.",
        codeUrl: "",
        demoUrl: "",
        tutorialUrl: ""
    },
    {
        id: "HIL-01",
        published: false,
        category: "embedded",
        title: "ESP32 Hardware-in-the-Loop (HIL) Telemetry & Watchdog Controller",
        fileId: "04_esp32_hil_controller",
        defaultFinish: "cad",
        hasRender: false,
        has3D: false,
        hasPdf: false,
        hasStep: false,
        tags: ["ESP32 C++", "PlatformIO", "500ms Watchdog", "pyserial"],
        tools: "C++ (PlatformIO), ESP32, Python (pyserial, Matplotlib)",
        materialMass: "500 ms Failsafe Watchdog | Non-Blocking micros() Timing",
        manufacturing: "Structured Serial Framing (<V,cmd> / <S> E-Stop)",
        note: "Engineered deterministic embedded C++ control framing streaming live PWM saturation and loop timing jitter to Python CSV diagnostics.",
        codeUrl: "",
        demoUrl: "",
        tutorialUrl: ""
    }
];
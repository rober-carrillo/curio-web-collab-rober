import { Cpu, Code, Zap, CircuitBoard, LucideIcon } from "lucide-react";
import type { ProjectData } from "@/src/introRegistries";

export const circuitSimulatorData: ProjectData = {
  id: "circuit-simulator",
  title: "Simple circuit project",
  subtitle:
    "Build and simulate circuits in the browser. Design your circuit, write code for a microcontroller, and run it in the Curio circuit simulator. Your work is saved to your account.",
  headerInfo: {
    difficulty: "Beginner",
    duration: "5-10 hours",
    components: "Circuit simulator, microcontroller, LEDs, buttons, buzzer",
  },
  imageUrl:
    "https://images.unsplash.com/photo-1555617981-dac3880eac6e?w=768&q=80",

  features: [
    {
      icon: CircuitBoard,
      title: "Circuit diagram",
      description: "Place parts and wire them in the visual editor",
    },
    {
      icon: Code,
      title: "Microcontroller code",
      description: "Write and edit code that runs on your simulated circuit",
    },
    {
      icon: Cpu,
      title: "Run in simulator",
      description: "Run your code in the browser with the Curio simulator",
    },
    {
      icon: Zap,
      title: "Saved to your account",
      description: "Your projects are stored in the cloud; continue on any device",
    },
  ],

  capabilities: [
    "Create a circuit with LEDs, buttons, and a buzzer",
    "Write code to control the circuit",
    "Run and debug in the built-in simulator",
    "Save and reopen projects from your account",
  ],

  workflows: {
    beginner: [
      { step: 1, title: "Open the lesson", description: "Start the beginner lesson with the embedded simulator" },
      { step: 2, title: "Explore the circuit", description: "Look at the default circuit and code" },
      { step: 3, title: "Make changes", description: "Edit the diagram or code and run again" },
      { step: 4, title: "Save your work", description: "Your project is saved to your account" },
    ],
    intermediate: [
      { step: 1, title: "Open the lesson", description: "Start the lesson with the embedded simulator" },
      { step: 2, title: "Modify the circuit", description: "Add or change parts and wiring" },
      { step: 3, title: "Update the code", description: "Change the code to match your circuit" },
      { step: 4, title: "Save your work", description: "Your project is saved to your account" },
    ],
    advanced: [
      { step: 1, title: "Open the lesson", description: "Start the lesson with the embedded simulator" },
      { step: 2, title: "Design your circuit", description: "Build a circuit from scratch or extend the template" },
      { step: 3, title: "Write and debug code", description: "Implement your logic and test in the simulator" },
      { step: 4, title: "Save your work", description: "Your project is saved to your account" },
    ],
  },

  levels: [
    {
      id: "beginner",
      title: "Beginner",
      duration: "5-10 hours",
      description: "Best for first-time users. Open the lesson and use the embedded simulator to explore a pre-built circuit and code.",
      features: [
        "Lesson with embedded Curio simulator",
        "Default circuit (LED, buttons, buzzer)",
        "Edit and run code in the browser",
        "Step-by-step in the lesson",
      ],
      color: "green",
    },
    {
      id: "intermediate",
      title: "Intermediate",
      duration: "5-10 hours",
      description: "Same lesson with more freedom to change the circuit and code.",
      features: [
        "Lesson with embedded Curio simulator",
        "Modify the circuit and code",
        "Run and test in the simulator",
      ],
      color: "blue",
    },
    {
      id: "advanced",
      title: "Advanced",
      duration: "5-10 hours",
      description: "Same lesson; design your own circuit and code with the simulator.",
      features: [
        "Lesson with embedded Curio simulator",
        "Full control over circuit and code",
        "Save to your account",
      ],
      color: "purple",
    },
  ],
};

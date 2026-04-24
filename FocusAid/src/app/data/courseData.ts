// ─── Shared content types ────────────────────────────────────────────────────

export interface WeeklyClass {
  week: number;
  title: string;
  description: string;
  type: 'video' | 'pdf';
  /** For video: e.g. "42 min" */
  duration?: string;
  /** For pdf: page count */
  pages?: number;
  completed: boolean;
}

export interface Assessment {
  id: string;
  title: string;
  type: 'mid-semester' | 'end-of-semester';
  dueDate: string;
  /** Duration in minutes */
  duration: number;
  /** 0 means open-ended / viva */
  questions: number;
  completed: boolean;
  /** Percentage score, only if completed */
  score?: number;
  /** Assessment appears after this week number in the curriculum */
  afterWeek: number;
}

export interface LiveClass {
  id: string;
  title: string;
  date: string;
  time: string;
  /** Duration in minutes */
  duration: number;
  topic: string;
  status: 'upcoming' | 'completed' | 'live';
  recordingAvailable?: boolean;
}

export interface CourseContent {
  weeklyClasses: WeeklyClass[];
  assessments: Assessment[];
  liveClasses: LiveClass[];
}

// ─── Per-course content ───────────────────────────────────────────────────────

export const COURSE_CONTENT: Record<string, CourseContent> = {

  // ── CSC 401 · Data Structures & Algorithms (progress 65% → 8/12 done) ──────
  csc401: {
    weeklyClasses: [
      { week: 1, title: 'Introduction to Data Structures', description: 'Overview of data structures, complexity analysis, and the role of algorithms in software design.', type: 'pdf', pages: 24, completed: true },
      { week: 2, title: 'Arrays & Dynamic Arrays', description: 'Static and dynamic arrays, memory allocation, and amortised analysis of dynamic resizing.', type: 'video', duration: '38 min', completed: true },
      { week: 3, title: 'Linked Lists — Singly & Doubly', description: 'Node-based linear structures, pointer manipulation, and trade-offs versus arrays.', type: 'video', duration: '45 min', completed: true },
      { week: 4, title: 'Stacks & Queues', description: 'LIFO and FIFO abstractions, array-based and linked-list-based implementations, and applications.', type: 'pdf', pages: 30, completed: true },
      { week: 5, title: 'Hash Tables & Hashing Techniques', description: 'Hash functions, collision resolution strategies: chaining, open addressing, and Robin Hood hashing.', type: 'video', duration: '52 min', completed: true },
      { week: 6, title: 'Binary Trees & Binary Search Trees', description: 'Tree terminology, BSTs, insertion, deletion, and in-/pre-/post-order traversal algorithms.', type: 'video', duration: '58 min', completed: true },
      { week: 7, title: 'AVL Trees & Tree Rotations', description: 'Self-balancing BSTs, single and double rotations, balance factor maintenance, and height proofs.', type: 'pdf', pages: 35, completed: true },
      { week: 8, title: 'Heaps & Priority Queues', description: 'Min/max heaps, heap operations, heapify, the heap-sort algorithm, and applications.', type: 'video', duration: '48 min', completed: true },
      { week: 9, title: 'Graph Representation & Traversal', description: 'Adjacency matrices, adjacency lists, BFS and DFS with time/space complexity analysis.', type: 'video', duration: '55 min', completed: false },
      { week: 10, title: 'Shortest Path Algorithms', description: "Dijkstra's algorithm, Bellman-Ford, Floyd-Warshall with worked examples and correctness proofs.", type: 'pdf', pages: 28, completed: false },
      { week: 11, title: 'Sorting Algorithms', description: 'Merge sort, quick sort, counting sort, and radix sort — deep analysis and comparisons.', type: 'video', duration: '62 min', completed: false },
      { week: 12, title: 'Complexity Analysis & Review', description: 'Big-O, Big-Ω, Big-Θ notation, recurrence relations, master theorem, and semester revision.', type: 'pdf', pages: 40, completed: false },
    ],
    assessments: [
      { id: 'csc401-mid', title: 'CSC 401 Mid-Semester Test', type: 'mid-semester', dueDate: 'Apr 15, 2026', duration: 60, questions: 30, completed: true, score: 78, afterWeek: 6 },
      { id: 'csc401-end', title: 'CSC 401 End-of-Semester Exam', type: 'end-of-semester', dueDate: 'May 30, 2026', duration: 120, questions: 60, completed: false, afterWeek: 12 },
    ],
    liveClasses: [
      { id: 'csc401-live-1', title: 'Tree Structures Q&A', date: 'Apr 2, 2026', time: '10:00 AM', duration: 60, topic: 'Live problem-solving covering BSTs, AVL trees, and tree traversal from weeks 4–6.', status: 'completed', recordingAvailable: true },
      { id: 'csc401-live-2', title: 'Graph Algorithms Clarification', date: 'Apr 28, 2026', time: '10:00 AM', duration: 60, topic: 'Clarification on BFS, DFS, and shortest-path algorithms ahead of the final exam.', status: 'upcoming' },
    ],
  },

  // ── CSC 420 · Computer Architecture (progress 45% → 5/12 done) ──────────────
  csc420: {
    weeklyClasses: [
      { week: 1, title: 'Computer Organisation Overview', description: 'Fundamental components of a computer system: CPU, memory, I/O, and their interconnections.', type: 'pdf', pages: 22, completed: true },
      { week: 2, title: 'Number Systems & Boolean Algebra', description: 'Binary, octal, hex conversions, Boolean laws, De Morgan theorems, and truth tables.', type: 'video', duration: '44 min', completed: true },
      { week: 3, title: 'Logic Gates & Combinational Circuits', description: 'Basic gates, half/full adders, multiplexers, decoders, and their VLSI implementations.', type: 'video', duration: '50 min', completed: true },
      { week: 4, title: 'Sequential Logic & Flip-Flops', description: 'SR, JK, D, and T flip-flops; registers, counters, and sequential state machine design.', type: 'pdf', pages: 32, completed: true },
      { week: 5, title: 'CPU Architecture & Instruction Sets', description: 'ALU design, control unit, instruction formats, addressing modes, and ISA concepts.', type: 'video', duration: '60 min', completed: true },
      { week: 6, title: 'Pipelining Techniques', description: 'Five-stage pipeline, hazards (data, control, structural), stalling, forwarding, and branch prediction.', type: 'pdf', pages: 28, completed: false },
      { week: 7, title: 'Memory Hierarchy & Cache', description: 'SRAM vs DRAM, direct-mapped and set-associative caches, replacement policies, and write strategies.', type: 'video', duration: '55 min', completed: false },
      { week: 8, title: 'Virtual Memory & Paging', description: 'Page tables, TLBs, page replacement algorithms (FIFO/LRU/Optimal), thrashing, and working-set model.', type: 'video', duration: '48 min', completed: false },
      { week: 9, title: 'I/O Systems & Buses', description: 'I/O interfaces, programmed I/O, DMA, interrupts, USB and PCIe bus architectures.', type: 'pdf', pages: 24, completed: false },
      { week: 10, title: 'Parallel Processing', description: "Flynn's taxonomy, SIMD, multi-core processors, shared memory, and cache coherence protocols.", type: 'video', duration: '52 min', completed: false },
      { week: 11, title: 'RISC vs CISC Architectures', description: 'Design philosophies, instruction encoding, ARM vs x86 comparisons, and modern hybrid designs.', type: 'pdf', pages: 36, completed: false },
      { week: 12, title: 'Modern Processor Design Trends', description: 'Superscalar execution, out-of-order processing, speculative execution, and future directions.', type: 'video', duration: '45 min', completed: false },
    ],
    assessments: [
      { id: 'csc420-mid', title: 'CSC 420 Mid-Semester Test', type: 'mid-semester', dueDate: 'Apr 10, 2026', duration: 60, questions: 25, completed: false, afterWeek: 6 },
      { id: 'csc420-end', title: 'CSC 420 End-of-Semester Exam', type: 'end-of-semester', dueDate: 'May 28, 2026', duration: 120, questions: 50, completed: false, afterWeek: 12 },
    ],
    liveClasses: [
      { id: 'csc420-live-1', title: 'CPU Architecture Deep Dive', date: 'Mar 10, 2026', time: '12:00 PM', duration: 75, topic: 'Walkthrough of CPU design and instruction-set exercises covering weeks 3–5.', status: 'completed', recordingAvailable: true },
    ],
  },

  // ── CSC 450 · Algorithm Design & Analysis (progress 55% → 7/12 done) ────────
  csc450: {
    weeklyClasses: [
      { week: 1, title: 'Algorithm Analysis Fundamentals', description: 'Empirical vs theoretical analysis, best/average/worst cases, and the RAM model of computation.', type: 'pdf', pages: 20, completed: true },
      { week: 2, title: 'Asymptotic Notation & Recurrences', description: 'Big-O families, recurrence relations, recursion trees, and the master theorem.', type: 'video', duration: '42 min', completed: true },
      { week: 3, title: 'Divide & Conquer', description: 'Paradigm overview, binary search, merge sort analysis, and Strassen matrix multiplication.', type: 'video', duration: '55 min', completed: true },
      { week: 4, title: 'Merge Sort & Quick Sort Deep Dive', description: 'In-place partitioning, randomised pivot selection, and worst-case avoidance strategies.', type: 'pdf', pages: 26, completed: true },
      { week: 5, title: 'Dynamic Programming Basics', description: 'Optimal substructure, overlapping subproblems, memoisation vs tabulation with worked examples.', type: 'video', duration: '65 min', completed: true },
      { week: 6, title: 'DP — Classic Problems', description: 'Longest common subsequence, 0/1 knapsack, coin change, and matrix chain multiplication.', type: 'video', duration: '58 min', completed: true },
      { week: 7, title: 'Greedy Algorithms', description: 'Greedy choice property, activity selection, Huffman coding, and proof-of-correctness techniques.', type: 'pdf', pages: 30, completed: true },
      { week: 8, title: 'Graph Algorithms — Minimum Spanning Trees', description: "Kruskal's and Prim's algorithms, union-find data structure, and complexity analysis.", type: 'video', duration: '50 min', completed: false },
      { week: 9, title: 'Shortest Path Algorithms', description: "Dijkstra's with priority queue, Bellman-Ford, DAG relaxation, and Johnson's algorithm.", type: 'video', duration: '48 min', completed: false },
      { week: 10, title: 'Network Flow', description: 'Ford-Fulkerson, Edmonds-Karp, max-flow min-cut theorem, and bipartite matching.', type: 'pdf', pages: 32, completed: false },
      { week: 11, title: 'NP-Completeness', description: 'P vs NP, Cook-Levin theorem, polynomial-time reductions, and key NP-complete problems.', type: 'video', duration: '60 min', completed: false },
      { week: 12, title: 'Approximation Algorithms', description: 'Approximation ratios, vertex cover, travelling salesman, and randomised approximation schemes.', type: 'pdf', pages: 28, completed: false },
    ],
    assessments: [
      { id: 'csc450-mid', title: 'CSC 450 Mid-Semester Test', type: 'mid-semester', dueDate: 'Apr 12, 2026', duration: 75, questions: 30, completed: true, score: 84, afterWeek: 6 },
      { id: 'csc450-end', title: 'CSC 450 End-of-Semester Exam', type: 'end-of-semester', dueDate: 'Jun 1, 2026', duration: 120, questions: 55, completed: false, afterWeek: 12 },
    ],
    liveClasses: [
      { id: 'csc450-live-1', title: 'Dynamic Programming Workshop', date: 'Mar 5, 2026', time: '2:00 PM', duration: 90, topic: 'Live problem-solving session covering DP patterns from weeks 5 & 6.', status: 'completed', recordingAvailable: true },
      { id: 'csc450-live-2', title: 'Graph Algorithms Review', date: 'Apr 14, 2026', time: '2:00 PM', duration: 60, topic: 'Revision of MST and shortest-path algorithms ahead of the final exam.', status: 'upcoming' },
    ],
  },

  // ── CSC 403 · Operating Systems (progress 30% → 4/12 done) ──────────────────
  csc403: {
    weeklyClasses: [
      { week: 1, title: 'OS Concepts & Architecture', description: 'Role of an OS, kernel vs user space, monolithic vs microkernel architectures, and boot process.', type: 'pdf', pages: 26, completed: true },
      { week: 2, title: 'Process Management & Scheduling', description: 'Process states, PCB, context switching, and CPU scheduling: FCFS, SJF, Round Robin, Priority.', type: 'video', duration: '52 min', completed: true },
      { week: 3, title: 'Process Synchronisation & Deadlocks', description: 'Race conditions, mutexes, semaphores, monitors, and deadlock detection, prevention, avoidance.', type: 'video', duration: '60 min', completed: true },
      { week: 4, title: 'Memory Management Basics', description: 'Contiguous allocation, internal/external fragmentation, compaction, paging, and segmentation.', type: 'pdf', pages: 30, completed: true },
      { week: 5, title: 'Virtual Memory & Paging', description: 'Demand paging, page faults, page replacement algorithms: FIFO, LRU, Optimal, Clock.', type: 'video', duration: '55 min', completed: false },
      { week: 6, title: 'File Systems', description: 'File concepts, directory structures, FAT, inode-based file systems, and journaling.', type: 'pdf', pages: 28, completed: false },
      { week: 7, title: 'I/O Systems & Device Drivers', description: 'I/O hardware, polling vs interrupt-driven I/O, device driver architecture, DMA, and RAID.', type: 'video', duration: '44 min', completed: false },
      { week: 8, title: 'Mass Storage Management', description: 'Disk structure, disk scheduling algorithms (SSTF, SCAN, C-SCAN), RAID levels, and SSDs.', type: 'pdf', pages: 22, completed: false },
      { week: 9, title: 'Security & Protection', description: 'Access control models, capabilities, ACLs, authentication, malware types, and OS hardening.', type: 'video', duration: '48 min', completed: false },
      { week: 10, title: 'Distributed Systems Overview', description: 'Client-server model, RPC, distributed file systems, consistency models, and replication.', type: 'pdf', pages: 34, completed: false },
      { week: 11, title: 'Virtualisation & Containers', description: 'Type-1/2 hypervisors, KVM, Docker, Linux namespaces, cgroups, and container orchestration.', type: 'video', duration: '50 min', completed: false },
      { week: 12, title: 'Linux Kernel Case Study', description: 'Linux architecture, system calls, proc/sysfs, the CFS scheduler, and kernel module writing.', type: 'video', duration: '65 min', completed: false },
    ],
    assessments: [
      { id: 'csc403-mid', title: 'CSC 403 Mid-Semester Test', type: 'mid-semester', dueDate: 'Apr 20, 2026', duration: 60, questions: 28, completed: false, afterWeek: 6 },
      { id: 'csc403-end', title: 'CSC 403 End-of-Semester Exam', type: 'end-of-semester', dueDate: 'Jun 5, 2026', duration: 120, questions: 55, completed: false, afterWeek: 12 },
    ],
    liveClasses: [
      { id: 'csc403-live-1', title: 'Process Synchronisation Q&A', date: 'Mar 25, 2026', time: '9:00 AM', duration: 60, topic: 'Live Q&A on deadlock scenarios and synchronisation primitives from week 3.', status: 'upcoming' },
    ],
  },

  // ── CSC 419 · Software Engineering (progress 70% → 8/12 done) ───────────────
  csc419: {
    weeklyClasses: [
      { week: 1, title: 'Software Engineering Principles', description: 'Software crisis history, engineering discipline, quality attributes, and IEEE standards overview.', type: 'pdf', pages: 24, completed: true },
      { week: 2, title: 'Requirements Engineering', description: 'Functional vs non-functional requirements, use cases, user stories, elicitation, and validation.', type: 'video', duration: '40 min', completed: true },
      { week: 3, title: 'UML Modelling', description: 'Class, sequence, activity, and state diagrams — techniques with hands-on modelling exercises.', type: 'pdf', pages: 36, completed: true },
      { week: 4, title: 'Software Architecture Patterns', description: 'MVC, layered, microservices, event-driven, and pipeline architectures with trade-off analysis.', type: 'video', duration: '52 min', completed: true },
      { week: 5, title: 'Agile & Scrum', description: 'Agile manifesto, Scrum framework, sprints, product backlogs, retrospectives, and SAFe scaling.', type: 'video', duration: '48 min', completed: true },
      { week: 6, title: 'Test-Driven Development', description: 'Red-green-refactor cycle, unit testing, mocking, test coverage metrics, and integration testing.', type: 'pdf', pages: 30, completed: true },
      { week: 7, title: 'Design Patterns — Creational', description: 'Singleton, Factory Method, Abstract Factory, Builder, and Prototype patterns with real examples.', type: 'video', duration: '58 min', completed: true },
      { week: 8, title: 'Design Patterns — Structural & Behavioral', description: 'Adapter, Decorator, Observer, Strategy, and Command patterns — when and how to apply them.', type: 'video', duration: '62 min', completed: true },
      { week: 9, title: 'Code Review & Quality Assurance', description: 'Static analysis tools, code review best practices, SonarQube, cyclomatic complexity, and QA metrics.', type: 'pdf', pages: 28, completed: false },
      { week: 10, title: 'DevOps & CI/CD', description: 'Continuous integration, delivery and deployment, GitHub Actions, Jenkins, Docker, and IaC.', type: 'video', duration: '45 min', completed: false },
      { week: 11, title: 'Software Maintenance & Refactoring', description: 'Technical debt, code smells, refactoring techniques, and legacy system modernisation strategies.', type: 'pdf', pages: 22, completed: false },
      { week: 12, title: 'Project Management & Documentation', description: 'Estimation, risk management, project plans, API documentation standards, and product handover.', type: 'video', duration: '40 min', completed: false },
    ],
    assessments: [
      { id: 'csc419-mid', title: 'CSC 419 Mid-Semester Test', type: 'mid-semester', dueDate: 'Apr 8, 2026', duration: 60, questions: 25, completed: true, score: 85, afterWeek: 6 },
      { id: 'csc419-end', title: 'CSC 419 End-of-Semester Exam', type: 'end-of-semester', dueDate: 'May 25, 2026', duration: 90, questions: 50, completed: false, afterWeek: 12 },
    ],
    liveClasses: [
      { id: 'csc419-live-1', title: 'Agile in Practice', date: 'Feb 20, 2026', time: '3:00 PM', duration: 75, topic: 'Real-world Scrum simulation and sprint planning exercise with the cohort.', status: 'completed', recordingAvailable: true },
      { id: 'csc419-live-2', title: 'Design Patterns Workshop', date: 'Mar 12, 2026', time: '3:00 PM', duration: 90, topic: 'Hands-on coding session implementing Creational and Behavioral patterns.', status: 'completed', recordingAvailable: true },
      { id: 'csc419-live-3', title: 'DevOps Tools Walkthrough', date: 'Apr 5, 2026', time: '3:00 PM', duration: 60, topic: 'Live demo of CI/CD pipelines, Docker containerisation, and GitHub Actions.', status: 'upcoming' },
    ],
  },

  // ── FYP · Final Year Project (progress 40% → 5/12 done) ─────────────────────
  fyp: {
    weeklyClasses: [
      { week: 1, title: 'Project Proposal & Scope Definition', description: 'Defining project objectives, scope boundaries, feasibility analysis, and supervisor selection criteria.', type: 'pdf', pages: 15, completed: true },
      { week: 2, title: 'Literature Review Methodology', description: 'Systematic review techniques, citation management tools, identifying research gaps, and writing structure.', type: 'pdf', pages: 20, completed: true },
      { week: 3, title: 'System Requirements Specification', description: 'Eliciting and documenting functional/non-functional requirements using MoSCoW prioritisation.', type: 'video', duration: '35 min', completed: true },
      { week: 4, title: 'System Design & Architecture', description: 'High-level architecture diagrams, technology stack selection, database design, and API design.', type: 'video', duration: '42 min', completed: true },
      { week: 5, title: 'Implementation Phase 1', description: 'Setting up the development environment, initial codebase scaffold, and first-sprint deliverables.', type: 'pdf', pages: 18, completed: true },
      { week: 6, title: 'Mid-Project Supervisor Review', description: 'Progress presentation to supervisor, feedback integration, and revised project plan for phase 2.', type: 'video', duration: '30 min', completed: false },
      { week: 7, title: 'Implementation Phase 2', description: 'Core feature development, Git branching strategy, code review protocol, and iterative testing.', type: 'pdf', pages: 16, completed: false },
      { week: 8, title: 'Testing & Validation', description: 'Unit tests, integration tests, user acceptance testing (UAT), and bug-tracking workflow.', type: 'video', duration: '38 min', completed: false },
      { week: 9, title: 'Data Analysis & Results', description: 'Analysing results, statistical significance testing, visualisation techniques, and interpretation.', type: 'pdf', pages: 24, completed: false },
      { week: 10, title: 'Thesis Writing', description: 'Structure of the final report, academic writing style, abstract writing, introduction, and conclusion.', type: 'video', duration: '28 min', completed: false },
      { week: 11, title: 'Presentation Preparation', description: 'Slide deck design principles, demo preparation, handling Q&A, and rehearsal strategies.', type: 'pdf', pages: 12, completed: false },
      { week: 12, title: 'Final Submission Guidelines', description: 'Submission format, plagiarism check, binding requirements, and viva voce preparation tips.', type: 'video', duration: '25 min', completed: false },
    ],
    assessments: [
      { id: 'fyp-mid', title: 'FYP Mid-Project Assessment', type: 'mid-semester', dueDate: 'Apr 5, 2026', duration: 30, questions: 0, completed: false, afterWeek: 6 },
      { id: 'fyp-end', title: 'FYP Final Submission & Viva', type: 'end-of-semester', dueDate: 'Jun 10, 2026', duration: 60, questions: 0, completed: false, afterWeek: 12 },
    ],
    liveClasses: [
      { id: 'fyp-live-1', title: 'Project Scope Workshop', date: 'Jan 30, 2026', time: '11:00 AM', duration: 60, topic: 'Group workshop to refine project scopes and identify common pitfalls before proposals are finalised.', status: 'completed', recordingAvailable: true },
      { id: 'fyp-live-2', title: 'Viva Preparation Session', date: 'May 20, 2026', time: '11:00 AM', duration: 90, topic: 'Mock viva Q&A, presentation tips, and final-submission walkthrough with supervisors.', status: 'upcoming' },
    ],
  },

  // ── internship · Industry Internship Program (progress 75% → 9/12 done) ─────
  internship: {
    weeklyClasses: [
      { week: 1, title: 'Internship Orientation & Onboarding', description: 'Programme overview, expectations, reporting structure, workplace ethics, and setting SMART goals.', type: 'pdf', pages: 18, completed: true },
      { week: 2, title: 'Workplace Environment Assessment', description: 'Evaluating your host organisation, understanding business processes, and initial observation log.', type: 'video', duration: '25 min', completed: true },
      { week: 3, title: 'Initial Project Brief', description: 'Receiving your first project assignment, stakeholder mapping, and scope documentation.', type: 'pdf', pages: 12, completed: true },
      { week: 4, title: 'Technical Skills in Practice', description: 'Applying academic knowledge to real industry tasks, gap analysis, and skills development plan.', type: 'video', duration: '30 min', completed: true },
      { week: 5, title: 'Month 1 Progress Report', description: 'Documenting achievements, challenges faced, mentor feedback, and targets for the next month.', type: 'pdf', pages: 14, completed: true },
      { week: 6, title: 'Industry Mentorship Session 1', description: 'Structured mentorship conversation on career development, industry trends, and networking strategies.', type: 'video', duration: '40 min', completed: true },
      { week: 7, title: 'Industry Mentorship Session 2', description: 'Deep dive into your project work, technical review with your industry mentor, and improvement areas.', type: 'video', duration: '35 min', completed: true },
      { week: 8, title: 'Project Implementation Report', description: 'Detailed report on project progress, technical decisions made, challenges encountered, and outcomes.', type: 'pdf', pages: 20, completed: true },
      { week: 9, title: 'Professional Development Workshop', description: 'Resume building, LinkedIn profile optimisation, interview skills, and salary negotiation workshop.', type: 'video', duration: '45 min', completed: true },
      { week: 10, title: 'Technical Documentation', description: 'Writing technical specifications, API documentation, user manuals, and handover documentation.', type: 'pdf', pages: 16, completed: false },
      { week: 11, title: 'Industry Presentation Preparation', description: 'Preparing the internship showcase presentation for the university panel and host company.', type: 'video', duration: '30 min', completed: false },
      { week: 12, title: 'Final Internship Report', description: 'Comprehensive final report covering all deliverables, learning outcomes, and future recommendations.', type: 'pdf', pages: 25, completed: false },
    ],
    assessments: [
      { id: 'it-mid', title: 'Mid-Internship Assessment', type: 'mid-semester', dueDate: 'Mar 15, 2026', duration: 45, questions: 20, completed: true, score: 82, afterWeek: 6 },
      { id: 'it-end', title: 'Final Internship Evaluation', type: 'end-of-semester', dueDate: 'Jun 15, 2026', duration: 60, questions: 30, completed: false, afterWeek: 12 },
    ],
    liveClasses: [
      { id: 'it-live-1', title: 'University Supervisor Check-in', date: 'Feb 5, 2026', time: '10:00 AM', duration: 45, topic: 'Welfare and progress check-in with your assigned university supervisor.', status: 'completed', recordingAvailable: false },
      { id: 'it-live-2', title: 'Industry Expert Talk', date: 'Mar 8, 2026', time: '2:00 PM', duration: 60, topic: 'Guest lecture by a senior engineer on modern software delivery and career growth.', status: 'completed', recordingAvailable: true },
      { id: 'it-live-3', title: 'Internship Wrap-up & Presentations', date: 'May 5, 2026', time: '10:00 AM', duration: 90, topic: 'Final presentations to the university panel, industry mentors, and certification ceremony.', status: 'upcoming' },
    ],
  },
};

// Streams 1 - 8
const CURRICULUM_PART_1 = [
  {
    streamName: 'IT & Computer Science',
    subjects: [
      {
        name: 'Java',
        description: 'Core Java, OOP principles, collections, and JVM concurrency.',
        topics: ['OOP & JVM Internals', 'Collections & Exception Handling', 'Multithreading'],
        mcqs: [
          [0, 'easy', 'technical', 'Which component of Java is responsible for converting bytecode into native machine instructions at runtime?', ['JDK', 'JVM', 'Javadoc', 'JAR'], 1],
          [0, 'medium', 'technical', 'Which keyword prevents a Java class from being subclassed?', ['static', 'abstract', 'final', 'volatile'], 2],
          [1, 'easy', 'technical', 'Which Java collection guarantees unique elements with O(1) average lookup time?', ['ArrayList', 'LinkedList', 'HashSet', 'TreeMap'], 2],
          [1, 'medium', 'technical', 'What happens when a checked exception is thrown inside a Java method without a try-catch block?', ['It is ignored at runtime', 'The method must declare it with throws', 'The JVM converts it to Error', 'Compilation succeeds silently'], 1],
          [2, 'hard', 'technical', 'Which interface allows a Java task to return a result and throw a checked exception when submitted to an ExecutorService?', ['Runnable', 'Callable', 'Comparator', 'Serializable'], 1],
        ],
        texts: [
          [0, 'easy', 'technical', 'Explain the difference between method overloading and method overriding in Java.', 'Method overloading occurs within the same class using the same method name with different parameter lists (compile-time polymorphism). Method overriding happens in a subclass redefining a superclass method with the same signature (runtime polymorphism).'],
          [1, 'medium', 'technical', 'How does HashMap handle key collisions internally in Java 8 and later?', 'HashMap stores entries in buckets indexed by hash(key). When multiple keys map to the same bucket, they are stored in a linked list, which converts into a balanced red-black tree once the bucket size exceeds TREEIFY_THRESHOLD (8) and table capacity is at least 64.'],
          [2, 'hard', 'technical', 'What is the purpose of the volatile keyword in Java, and when is synchronization still required?', 'volatile guarantees visibility of variable updates across threads by reading/writing directly to main memory and preventing instruction reordering. However, it does not guarantee atomicity for compound operations like count++, so synchronized blocks or Atomic classes are still required.'],
        ],
      },
      {
        name: 'Python',
        description: 'Python syntax, data structures, generators, and memory management.',
        topics: ['Data Types & Comprehensions', 'Functions & Decorators', 'Concurrency & GIL'],
        mcqs: [
          [0, 'easy', 'technical', 'Which built-in Python data type is immutable?', ['list', 'dict', 'set', 'tuple'], 3],
          [0, 'medium', 'technical', 'What is the output type of the expression (x * 2 for x in range(5)) in Python?', ['list', 'tuple', 'generator', 'set'], 2],
          [1, 'medium', 'technical', 'Which statement accurately describes *args in a Python function definition?', ['Collects extra keyword arguments as a dict', 'Collects extra positional arguments as a tuple', 'Forces arguments to be keyword-only', 'Unpacks a dictionary automatically'], 1],
          [1, 'hard', 'technical', 'What does @functools.wraps(func) preserve when writing a Python decorator?', ['Loop iteration speed', 'Original function metadata such as __name__ and __doc__', 'Global variable bindings', 'Thread lock state'], 1],
          [2, 'hard', 'technical', 'Why does the CPython Global Interpreter Lock (GIL) primarily affect CPU-bound threads?', ['It disables network I/O', 'Only one thread executes Python bytecode at a time per process', 'It prevents garbage collection', 'It restricts recursion depth to 10'], 1],
        ],
        texts: [
          [0, 'easy', 'technical', 'Explain the difference between shallow copy and deep copy in Python.', 'A shallow copy creates a new container object but inserts references to the original nested objects. A deep copy recursively copies the container and all nested objects so changes to nested elements do not affect the original.'],
          [1, 'medium', 'technical', 'What are Python generators and why are they memory-efficient for large datasets?', 'Generators are functions using yield that produce items lazily one at a time while preserving execution state, avoiding loading an entire sequence into memory at once.'],
          [2, 'hard', 'technical', 'When would you choose multiprocessing over threading in Python?', 'Multiprocessing bypasses the GIL by running separate OS processes with independent Python interpreters, making it ideal for CPU-bound workloads, whereas threading suits I/O-bound tasks where threads release the GIL while waiting.'],
        ],
      },
      {
        name: 'C Programming',
        description: 'Pointers, dynamic memory allocation, structs, and low-level execution.',
        topics: ['Pointers & Arrays', 'Dynamic Memory Management', 'Storage Classes & Preprocessor'],
        mcqs: [
          [0, 'easy', 'technical', 'Which operator is used in C to obtain the memory address of a variable?', ['*', '&', '->', '%'], 1],
          [0, 'medium', 'technical', 'What is the difference between ptr++ and (*ptr)++ when ptr is an int pointer?', ['Both increment the integer value', 'ptr++ moves to the next int address; (*ptr)++ increments the pointed value', 'Both cause a compile error', '(*ptr)++ moves to the next address'], 1],
          [1, 'easy', 'technical', 'Which standard C library function allocates memory and initializes all bytes to zero?', ['malloc()', 'calloc()', 'realloc()', 'free()'], 1],
          [1, 'hard', 'technical', 'What causes a dangling pointer in C?', ['Initializing a pointer to NULL', 'Freeing heap memory without resetting the pointer to NULL', 'Using sizeof on an array', 'Declaring a const pointer'], 1],
          [2, 'medium', 'technical', 'What is the lifetime of a static local variable inside a C function?', ['Only for a single function call', 'Across the entire execution of the program', 'Until the next loop iteration', 'Until free() is called'], 1],
        ],
        texts: [
          [0, 'easy', 'technical', 'Explain the relationship between arrays and pointers in C.', 'In most expressions, an array name decays to a pointer to its first element, allowing pointer arithmetic to traverse elements. However, an array is not a modifiable lvalue and sizeof(arr) returns the full array byte size rather than pointer size.'],
          [1, 'medium', 'technical', 'Compare stack allocation and heap allocation in C.', 'Stack memory is managed automatically for local variables with fast LIFO allocation and limited size. Heap memory is manually allocated and freed via malloc/calloc/free, persists beyond function scope, and can lead to leaks if not freed.'],
          [2, 'hard', 'technical', 'Why should macros with side-effect arguments (like SQUARE(x++)) be avoided in C?', 'Macros perform literal text substitution before compilation, so SQUARE(x++) expands to (x++)*(x++), incrementing x twice and causing undefined behavior. Inline functions evaluate arguments once and enforce type checking.'],
        ],
      },
      {
        name: 'C++',
        description: 'Object-oriented C++, RAII, smart pointers, and STL containers.',
        topics: ['OOP & Virtual Dispatch', 'RAII & Smart Pointers', 'Standard Template Library'],
        mcqs: [
          [0, 'easy', 'technical', 'Which mechanism enables runtime polymorphism in C++?', ['Function overloading', 'Virtual functions with base pointers/references', 'Templates', 'Inline functions'], 1],
          [0, 'hard', 'technical', 'Why should a polymorphic C++ base class declare a virtual destructor?', ['To speed up object creation', 'To ensure derived class destructors run when deleting via base pointer', 'To prevent inheritance', 'To enable multiple inheritance'], 1],
          [1, 'medium', 'technical', 'Which C++11 smart pointer enforces exclusive ownership of a dynamically allocated object?', ['std::shared_ptr', 'std::weak_ptr', 'std::unique_ptr', 'std::auto_ptr'], 2],
          [2, 'easy', 'technical', 'What is the worst-case lookup complexity of std::map in C++?', ['O(1)', 'O(log n)', 'O(n)', 'O(n log n)'], 1],
          [2, 'medium', 'technical', 'Which STL container provides O(1) amortized insertion at the back and contiguous memory storage?', ['std::list', 'std::deque', 'std::vector', 'std::set'], 2],
        ],
        texts: [
          [0, 'easy', 'technical', 'What is the difference between a C++ reference and a pointer?', 'A reference is an alias that must be initialized upon declaration, cannot be null, and cannot be reseated to another object. A pointer stores a memory address, can be null, and can be reassigned.'],
          [1, 'medium', 'technical', 'Explain RAII (Resource Acquisition Is Initialization) in C++.', 'RAII ties resource ownership (memory, file handles, mutexes) to object lifetime: resources are acquired in the constructor and released deterministically in the destructor, preventing leaks even when exceptions occur.'],
          [2, 'hard', 'technical', 'How do move semantics (std::move and rvalue references) improve performance in C++?', 'Move semantics allow transferring ownership of internal heap buffers from temporary (rvalue) objects to destination objects instead of performing expensive deep copies.'],
        ],
      },
      {
        name: 'DBMS',
        description: 'Relational database design, SQL querying, normalization, and transactions.',
        topics: ['Normalization & Keys', 'SQL & Indexing', 'Transactions & ACID'],
        mcqs: [
          [0, 'easy', 'technical', 'Which normal form eliminates partial functional dependencies on a composite primary key?', ['1NF', '2NF', '3NF', 'BCNF'], 1],
          [0, 'medium', 'technical', 'What is a candidate key in a relational table?', ['Any foreign key column', 'A minimal superkey that uniquely identifies each tuple', 'A nullable unique index', 'A surrogate integer only'], 1],
          [1, 'easy', 'technical', 'Which SQL clause filters grouped rows after aggregation?', ['WHERE', 'GROUP BY', 'HAVING', 'ORDER BY'], 2],
          [1, 'medium', 'technical', 'What is the main trade-off of adding multiple B-Tree indexes on a heavily written table?', ['Slower SELECT queries', 'Faster reads at the cost of slower INSERT/UPDATE/DELETE and extra storage', 'Loss of ACID guarantees', 'Automatic table partitioning'], 1],
          [2, 'hard', 'technical', 'Which isolation anomaly occurs when a transaction re-executes a range query and sees newly inserted matching rows from another committed transaction?', ['Dirty Read', 'Non-Repeatable Read', 'Phantom Read', 'Lost Update'], 2],
        ],
        texts: [
          [0, 'easy', 'technical', 'Explain the difference between Primary Key, Unique Key, and Foreign Key.', 'A Primary Key uniquely identifies every row and cannot be NULL (one per table). A Unique Key enforces uniqueness but typically allows NULLs and multiple unique constraints per table. A Foreign Key references a key in another table to enforce referential integrity.'],
          [1, 'medium', 'technical', 'Compare INNER JOIN, LEFT JOIN, and FULL OUTER JOIN in SQL.', 'INNER JOIN returns only matching rows from both tables. LEFT JOIN returns all rows from the left table plus matching right rows (NULL when absent). FULL OUTER JOIN retains all rows from both tables, filling unmatched sides with NULL.'],
          [2, 'hard', 'technical', 'Describe the four ACID properties of database transactions.', 'Atomicity ensures all-or-nothing execution; Consistency guarantees valid state transitions adhering to constraints; Isolation keeps concurrent transactions from interfering; Durability ensures committed changes survive system crashes.'],
        ],
      },
      {
        name: 'Operating Systems',
        description: 'Process scheduling, deadlocks, virtual memory, and synchronization.',
        topics: ['Processes & Threads', 'CPU Scheduling & Deadlocks', 'Memory & Paging'],
        mcqs: [
          [0, 'easy', 'technical', 'Which resource is shared among threads of the same process?', ['Program Counter', 'Register set', 'Heap and code address space', 'Thread stack'], 2],
          [1, 'medium', 'technical', 'Which is NOT one of the four Coffman conditions required for deadlock?', ['Mutual Exclusion', 'Hold and Wait', 'Preemption', 'Circular Wait'], 2],
          [1, 'easy', 'technical', 'Which CPU scheduling algorithm can suffer from starvation of long processes?', ['Round Robin', 'FCFS', 'Shortest Job First (SJF)', 'FIFO'], 2],
          [2, 'medium', 'technical', 'What hardware component translates virtual addresses to physical addresses using a TLB?', ['ALU', 'MMU', 'DMA Controller', 'Northbridge'], 1],
          [2, 'hard', 'technical', 'What causes thrashing in a virtual memory system?', ['Excessive CPU cache hits', 'Processes spending more time paging than executing due to insufficient frames', 'Using SSD swap space', 'Too many context switches in idle state'], 1],
        ],
        texts: [
          [0, 'easy', 'technical', 'Explain the difference between a process and a thread.', 'A process is an independent execution unit with its own isolated virtual address space and OS resources. A thread is a lightweight execution path within a process sharing heap, code, and file descriptors while maintaining its own stack and registers.'],
          [1, 'medium', 'technical', 'How does Round Robin scheduling work, and how does the time quantum affect performance?', 'Round Robin assigns each ready process a fixed time slice cyclically. Too small a quantum increases context-switch overhead; too large a quantum degrades behavior toward FCFS with poorer interactive response times.'],
          [2, 'hard', 'technical', 'Explain paging and what happens during a page fault.', 'Paging divides virtual memory into fixed-size pages mapped to physical frames via a page table. When an accessed page is not in RAM, the MMU triggers a page fault trap, the OS loads the page from disk into a free or evicted frame, updates the page table, and restarts the instruction.'],
        ],
      },
      {
        name: 'Computer Networks',
        description: 'OSI/TCP-IP models, routing, transport protocols, DNS, and HTTP.',
        topics: ['OSI & TCP/IP Layers', 'TCP vs UDP & Congestion', 'DNS, HTTP & Subnetting'],
        mcqs: [
          [0, 'easy', 'technical', 'At which OSI layer do routers primarily forward packets using IP addresses?', ['Data Link Layer', 'Network Layer', 'Transport Layer', 'Session Layer'], 1],
          [1, 'easy', 'technical', 'Which transport protocol provides connectionless, low-overhead delivery without guaranteed ordering?', ['TCP', 'UDP', 'SCTP', 'HTTP'], 1],
          [1, 'medium', 'technical', 'Which step completes the TCP three-way handshake from the client side?', ['SYN', 'SYN-ACK', 'ACK', 'FIN'], 2],
          [2, 'medium', 'technical', 'Which HTTP status code indicates that a resource was successfully created on the server?', ['200', '201', '204', '302'], 1],
          [2, 'hard', 'technical', 'How many usable host IPv4 addresses are available in a /26 subnet?', ['30', '62', '64', '126'], 1],
        ],
        texts: [
          [0, 'easy', 'technical', 'Explain what happens behind the scenes when you type a URL into a browser and press Enter.', 'The browser resolves the domain via DNS, opens a TCP connection (and TLS handshake for HTTPS), sends an HTTP request, receives the HTTP response, and parses HTML/CSS/JS to render the page.'],
          [1, 'medium', 'technical', 'Compare TCP and UDP with suitable real-world use cases.', 'TCP provides reliable, ordered, congestion-controlled byte streams suited for HTTP, email, and file transfers. UDP offers minimal-header, connectionless datagrams suited for live video, VoIP, DNS lookups, and online gaming where low latency outweighs retransmission.'],
          [2, 'hard', 'technical', 'Explain how TCP flow control differs from TCP congestion control.', 'Flow control (using advertised receive window rwnd) prevents a fast sender from overwhelming a slow receiver buffer. Congestion control (using cwnd, slow start, and congestion avoidance) protects the intermediate network from packet loss and router queue saturation.'],
        ],
      },
      {
        name: 'Data Structures',
        description: 'Arrays, linked lists, trees, graphs, hashing, and algorithmic complexity.',
        topics: ['Linear Structures & Complexity', 'Trees & Heaps', 'Graphs & Hashing'],
        mcqs: [
          [0, 'easy', 'technical', 'Which data structure follows Last-In, First-Out (LIFO) ordering?', ['Queue', 'Stack', 'Min-Heap', 'Deque'], 1],
          [0, 'medium', 'technical', 'What is the time complexity to insert an element at the head of a singly linked list?', ['O(1)', 'O(log n)', 'O(n)', 'O(n log n)'], 0],
          [1, 'medium', 'technical', 'Which traversal of a Binary Search Tree yields elements in sorted ascending order?', ['Preorder', 'Inorder', 'Postorder', 'Level-order'], 1],
          [1, 'hard', 'technical', 'What is the worst-case time complexity of inserting an element into a binary heap of size n?', ['O(1)', 'O(log n)', 'O(n)', 'O(n log n)'], 1],
          [2, 'medium', 'technical', 'Which graph traversal algorithm guarantees finding the shortest path in an unweighted graph?', ['DFS', 'BFS', 'Topological Sort', 'Kruskal'], 1],
        ],
        texts: [
          [0, 'easy', 'technical', 'Compare arrays and linked lists in terms of memory layout and access patterns.', 'Arrays store elements contiguously for O(1) random access and great CPU cache locality, but resizing or mid-array insertions take O(n). Linked lists use non-contiguous nodes with pointers, offering O(1) insertion/deletion given a node reference but O(n) sequential access.'],
          [1, 'medium', 'technical', 'Explain how a Min-Heap works and where it is commonly applied.', 'A Min-Heap is a complete binary tree where every parent node is smaller than or equal to its children, stored efficiently in an array. It supports O(1) peek-min and O(log n) insert/extract-min, powering priority queues, Dijkstra’s algorithm, and heap sort.'],
          [2, 'hard', 'technical', 'How do you detect a cycle in a directed graph compared to an undirected graph?', 'In an undirected graph, a cycle exists if DFS encounters an already-visited neighbor other than the immediate parent. In a directed graph, a cycle exists only if DFS reaches a node currently on the active recursion stack (or via Kahn’s algorithm leaving nodes with non-zero in-degree).'],
        ],
      },
      {
        name: 'Web Development',
        description: 'HTML/CSS, modern JavaScript, React architecture, REST APIs, and web security.',
        topics: ['Frontend & DOM/React', 'REST APIs & HTTP', 'Web Security & Performance'],
        mcqs: [
          [0, 'easy', 'technical', 'Which React hook is designed to synchronize a component with external systems such as API requests or subscriptions?', ['useMemo', 'useEffect', 'useRef', 'useReducer'], 1],
          [0, 'medium', 'technical', 'Why should unique, stable keys be provided when rendering lists in React?', ['To apply CSS automatically', 'To help React identify which items changed, added, or removed during reconciliation', 'To sort array elements', 'To prevent JSX compilation errors'], 1],
          [1, 'easy', 'technical', 'Which HTTP method is idempotent and typically used to replace an entire resource?', ['POST', 'PUT', 'PATCH', 'CONNECT'], 1],
          [2, 'medium', 'technical', 'What security vulnerability occurs when untrusted user input is executed as JavaScript inside another user’s browser?', ['SQL Injection', 'CSRF', 'Cross-Site Scripting (XSS)', 'Clickjacking'], 2],
          [2, 'hard', 'technical', 'What is the primary purpose of CORS (Cross-Origin Resource Sharing) headers?', ['Encrypting database passwords', 'Allowing browsers to permit controlled cross-origin HTTP requests from specified origins', 'Compressing static bundles', 'Caching DNS records'], 1],
        ],
        texts: [
          [0, 'easy', 'technical', 'Explain the Virtual DOM and reconciliation process in React.', 'React maintains an in-memory representation of UI trees. When state changes, React creates a new virtual tree, diffs it against the previous one using heuristics like keys and element types, and batches minimal actual DOM updates.'],
          [1, 'medium', 'technical', 'What makes an API RESTful, and how do status codes communicate outcomes?', 'RESTful APIs organize functionality around resource URIs manipulated via standard HTTP verbs (GET, POST, PUT, PATCH, DELETE) with stateless requests. Status codes signal success (2xx), redirection (3xx), client validation/auth errors (4xx), and server failures (5xx).'],
          [2, 'hard', 'technical', 'Explain the difference between XSS and CSRF and how each is mitigated.', 'XSS injects malicious scripts into trusted pages; mitigate via output escaping, avoiding unsafe HTML injection, and Content Security Policy. CSRF tricks an authenticated browser into sending unwanted requests; mitigate with SameSite cookies, CSRF tokens, or Bearer Authorization headers.'],
        ],
      },
      {
        name: 'Software Engineering',
        description: 'SDLC models, Agile practices, testing strategies, and clean architecture.',
        topics: ['SDLC & Agile', 'Design Principles & Testing', 'Git & CI/CD Workflows'],
        mcqs: [
          [0, 'easy', 'technical', 'Which Agile ceremony focuses on inspecting team processes and identifying improvements after each sprint?', ['Daily Standup', 'Sprint Planning', 'Sprint Retrospective', 'Backlog Refinement'], 2],
          [1, 'medium', 'technical', 'What does the "S" in SOLID principles stand for?', ['Static Binding', 'Single Responsibility Principle', 'Service Locator', 'Structured Inheritance'], 1],
          [1, 'easy', 'technical', 'Which testing level verifies how multiple modules or services work together?', ['Unit Testing', 'Integration Testing', 'Smoke Testing', 'Mutation Testing'], 1],
          [2, 'medium', 'technical', 'Which Git command integrates commits from another branch by replaying commits on top of the current branch?', ['git fetch', 'git rebase', 'git reset', 'git stash'], 1],
          [0, 'hard', 'hr', 'How should a team handle unexpected scope changes midway through a committed sprint?', ['Silently add work without updating timelines', 'Evaluate impact with the Product Owner and re-prioritize or defer items to the next sprint', 'Skip automated tests to ship faster', 'Rewrite the project specification alone'], 1],
        ],
        texts: [
          [0, 'easy', 'technical', 'Compare Waterfall and Agile software development methodologies.', 'Waterfall follows sequential phases with fixed upfront requirements, suitable when scope rarely changes. Agile delivers working increments in short iterations with continuous feedback, adapting smoothly to evolving requirements.'],
          [1, 'medium', 'technical', 'Explain the Testing Pyramid and why unit tests form its base.', 'The Testing Pyramid recommends many fast, isolated unit tests at the base, fewer integration tests in the middle, and minimal slow end-to-end UI tests at the top to balance confidence, speed, and maintenance cost.'],
          [2, 'medium', 'hr', 'Describe how you approach code reviews constructively when giving or receiving feedback.', 'Focus comments on code clarity, edge cases, and maintainability rather than personal style. Provide actionable suggestions with rationale when reviewing, and welcome feedback objectively as a shared effort to raise quality.'],
        ],
      },
    ],
  },
  {
    streamName: 'Computer Applications',
    subjects: [
      {
        name: 'Enterprise Application Development',
        description: 'Layered architectures, MVC patterns, and relational persistence in business apps.',
        topics: ['MVC & Layered Architecture', 'Session & State Management'],
        mcqs: [
          [0, 'easy', 'technical', 'In the MVC pattern, which layer handles incoming user requests and coordinates responses?', ['Model', 'View', 'Controller', 'Schema'], 2],
          [0, 'medium', 'technical', 'Why is business logic separated from presentation views in enterprise applications?', ['To reduce file count', 'To improve testability, reuse, and independent maintenance', 'To bypass database indexes', 'To disable authentication'], 1],
          [1, 'easy', 'technical', 'Which HTTP mechanism stores small state tokens on the client browser across requests?', ['Cookie', 'Socket', 'DNS Record', 'Trigger'], 0],
          [1, 'medium', 'technical', 'What is a key advantage of stateless JWT authentication over server-memory sessions for horizontal scaling?', ['JWTs require no secret key', 'Any backend instance can verify the token without shared session memory', 'JWTs never expire', 'Tokens are invisible to HTTPS'], 1],
          [0, 'hard', 'technical', 'Which pattern decouples data access code from domain logic using an abstraction layer?', ['Singleton Pattern', 'Repository Pattern', 'Decorator Pattern', 'Observer Pattern'], 1],
        ],
        texts: [
          [0, 'easy', 'technical', 'Explain the responsibilities of Model, View, and Controller in a web application.', 'Model manages data structures, validation, and database persistence; View renders the UI presented to users; Controller accepts input, invokes Model/service logic, and selects the response.'],
          [1, 'medium', 'technical', 'Compare server-side sessions with token-based authentication in multi-client applications.', 'Server-side sessions store state in memory/Redis and send an ID cookie, allowing instant server revocation. Token-based auth (JWT) embeds signed claims on the client, simplifying mobile/API integration and stateless scaling.'],
          [0, 'hard', 'technical', 'How does separation of concerns reduce defects as an application grows?', 'By isolating routing, validation, business rules, and persistence into focused modules, changes in one layer rarely break unrelated layers and unit testing becomes straightforward.'],
        ],
      },
      {
        name: 'Cloud Computing & Virtualization',
        description: 'Cloud service models, containers, and scalable deployment basics.',
        topics: ['IaaS, PaaS & SaaS', 'Containers & Scaling'],
        mcqs: [
          [0, 'easy', 'technical', 'Which cloud service model provides managed runtime environments so developers focus on deploying code?', ['IaaS', 'PaaS', 'SaaS', 'Bare Metal'], 1],
          [0, 'medium', 'technical', 'What is the main difference between horizontal scaling and vertical scaling?', ['Horizontal adds more machines; vertical upgrades CPU/RAM on an existing machine', 'Horizontal upgrades RAM only', 'Vertical adds load balancers', 'They are identical'], 0],
          [1, 'easy', 'technical', 'What differentiates a Docker container from a traditional virtual machine?', ['Containers require separate guest OS kernels', 'Containers share the host OS kernel and isolate user space', 'VMs cannot run Linux', 'Containers only run static HTML'], 1],
          [1, 'medium', 'technical', 'Which component distributes incoming client traffic across multiple backend instances?', ['Load Balancer', 'Compiler', 'Subnet Mask', 'SSH Daemon'], 0],
          [1, 'hard', 'technical', 'Why should containerized applications avoid storing persistent user uploads inside the container filesystem?', ['Containers do not support JSON', 'Container filesystems are ephemeral and lost when containers restart or scale', 'Cloud providers ban file writes', 'Docker blocks port 80'], 1],
        ],
        texts: [
          [0, 'easy', 'technical', 'Explain IaaS, PaaS, and SaaS with a practical example of each.', 'IaaS offers virtualized infrastructure like EC2; PaaS offers managed app platforms like Heroku or App Engine; SaaS delivers ready-to-use applications over the browser like Google Workspace.'],
          [1, 'medium', 'technical', 'Why are containers widely used in CI/CD pipelines?', 'Containers package code and exact runtime dependencies into immutable images, eliminating environment drift between local development, staging, and production.'],
          [1, 'hard', 'technical', 'What steps ensure zero-downtime deployments in cloud web services?', 'Run multiple instances behind a load balancer, perform rolling or blue-green deployments with health checks, maintain backward-compatible database migrations, and drain active connections gracefully.'],
        ],
      },
    ],
  },
  {
    streamName: 'Software Development',
    subjects: [
      {
        name: 'API Design & Backend Architecture',
        description: 'RESTful design, validation, pagination, rate limiting, and error handling.',
        topics: ['REST Contracts & Pagination', 'Middleware & Error Handling'],
        mcqs: [
          [0, 'easy', 'technical', 'Which HTTP status code best represents a validation error in a client request payload?', ['200', '400', '404', '503'], 1],
          [0, 'medium', 'technical', 'Why is pagination important on list endpoints returning database collections?', ['It encrypts JSON responses', 'It bounds memory, network payload, and database query time as data grows', 'It replaces authentication', 'It prevents CORS errors'], 1],
          [1, 'easy', 'technical', 'In Express.js, what triggers the global error-handling middleware?', ['Calling next(err)', 'Calling res.json()', 'Using GET instead of POST', 'Importing dotenv'], 0],
          [1, 'medium', 'technical', 'Which technique protects public APIs from brute-force login attempts or abusive traffic spikes?', ['Base64 encoding', 'Rate limiting', 'CSS minification', 'HTML escaping'], 1],
          [0, 'hard', 'technical', 'What makes cursor-based pagination preferable to offset pagination on large, rapidly changing feeds?', ['It uses fewer HTTP headers', 'It avoids skipped or duplicated records when new rows are inserted', 'It requires no database index', 'It works only with XML'], 1],
        ],
        texts: [
          [0, 'easy', 'technical', 'Design clean REST endpoints for managing a collection of tasks and explain each HTTP verb.', 'GET /tasks lists tasks, POST /tasks creates one, GET /tasks/:id fetches one, PUT/PATCH /tasks/:id updates it, and DELETE /tasks/:id removes it, each returning appropriate 2xx/4xx status codes.'],
          [1, 'medium', 'technical', 'Why should backend APIs never return raw stack traces or database errors to clients in production?', 'Raw errors can leak file paths, library versions, SQL/Mongo queries, or internal architecture to attackers. Production servers should log full details internally and return sanitized messages externally.'],
          [1, 'hard', 'technical', 'How do idempotency keys prevent duplicate transactions in payment or order APIs?', 'The client sends a unique Idempotency-Key header with retries; the server caches the first processed outcome for that key and returns the stored response on duplicate retries instead of charging twice.'],
        ],
      },
      {
        name: 'Automated Testing & Debugging',
        description: 'Unit tests, mocking, integration suites, and systematic root-cause debugging.',
        topics: ['Unit & Integration Testing', 'Debugging Strategies'],
        mcqs: [
          [0, 'easy', 'technical', 'What is the primary goal of mocking external APIs inside unit tests?', ['To skip assertions', 'To isolate the unit under test and keep tests fast and deterministic', 'To test production servers directly', 'To increase bundle size'], 1],
          [0, 'medium', 'technical', 'Which Arrange-Act-Assert phase sets up inputs and preconditions?', ['Act', 'Assert', 'Arrange', 'Teardown'], 2],
          [1, 'easy', 'technical', 'What is the first step in debugging a reproducible production bug?', ['Rewrite the whole module', 'Reproduce the failure consistently with minimal inputs and inspect logs/state', 'Delete unit tests', 'Upgrade all packages randomly'], 1],
          [1, 'medium', 'technical', 'What is a regression test?', ['A test checking UI colors only', 'A test added to verify a previously fixed bug does not reoccur', 'A load test for 10,000 users', 'A manual deployment checklist'], 1],
          [0, 'hard', 'technical', 'Why is 100% line coverage insufficient to guarantee bug-free software?', ['Coverage tools are always broken', 'Line coverage does not verify boundary conditions, missing edge-case branches, or assertion quality', 'Unit tests cannot test functions', 'Async code cannot be tested'], 1],
        ],
        texts: [
          [0, 'easy', 'technical', 'Explain the difference between a stub, a mock, and a spy in automated testing.', 'A stub returns canned responses; a mock verifies expected interactions/calls; a spy wraps a real implementation while recording call arguments and counts.'],
          [1, 'medium', 'technical', 'Walk through how you debug an intermittent asynchronous race condition.', 'Reproduce with deterministic timing or stress runs, add correlation IDs to logs, inspect shared mutable state or unawaited promises, and synchronize or isolate state transitions with tests verifying ordering.'],
          [1, 'medium', 'hr', 'Tell me about a challenging bug you resolved and what preventive change you introduced afterward.', 'Describe the symptom, systematic isolation steps, root cause, and a concrete safeguard such as input validation, a regression test, or improved error monitoring.'],
        ],
      },
    ],
  },
  {
    streamName: 'Data Science & Analytics',
    subjects: [
      {
        name: 'Statistics & Exploratory Data Analysis',
        description: 'Descriptive statistics, probability distributions, hypothesis testing, and outliers.',
        topics: ['Descriptive Statistics & Distributions', 'Hypothesis Testing & A/B Tests'],
        mcqs: [
          [0, 'easy', 'technical', 'Which measure of central tendency is least affected by extreme outliers?', ['Mean', 'Median', 'Range', 'Variance'], 1],
          [0, 'medium', 'technical', 'What does a positively skewed distribution look like?', ['Long tail extends to the left', 'Long tail extends to the right and mean > median', 'Mean equals mode and median', 'All values are negative'], 1],
          [1, 'easy', 'technical', 'In hypothesis testing, what does a p-value below the significance threshold alpha (e.g., 0.05) indicate?', ['The null hypothesis is proven true', 'Observed data is unlikely under the null hypothesis, supporting rejection of H0', 'Sample size was too small', 'Zero bias exists in collection'], 1],
          [1, 'medium', 'technical', 'What is a Type I error in hypothesis testing?', ['Failing to reject a false null hypothesis', 'Rejecting a true null hypothesis (false positive)', 'Dividing by zero', 'Using median instead of mean'], 1],
          [0, 'hard', 'technical', 'Why does correlation between two variables not establish causation?', ['Correlation only works on categorical data', 'Confounding variables or reverse causality may drive both metrics simultaneously', 'Pearson r exceeds 1.0', 'Correlation ignores variance'], 1],
        ],
        texts: [
          [0, 'easy', 'technical', 'Explain how you detect and handle missing values and outliers during EDA.', 'Inspect missingness patterns (MCAR/MAR/MNAR), decide between domain-aware imputation or dropping sparse fields, and detect outliers via IQR/z-scores while distinguishing data-entry errors from valid extreme events.'],
          [1, 'medium', 'technical', 'How do you design a clean A/B test and avoid peeking bias?', 'Define the primary metric, minimum detectable effect, power, and required sample size upfront; randomize cleanly; avoid stopping early on interim p-values; and verify novelty or instrumentation effects.'],
          [1, 'hard', 'technical', 'Explain the Central Limit Theorem and why it matters in analytics.', 'The CLT states that the sampling distribution of the sample mean approaches normality as sample size grows, regardless of the population shape, enabling confidence intervals and hypothesis tests on real-world skewed metrics.'],
        ],
      },
      {
        name: 'SQL & Data Visualization',
        description: 'Analytical SQL window functions, KPI aggregation, and executive dashboards.',
        topics: ['Window Functions & CTEs', 'Data Storytelling & Dashboards'],
        mcqs: [
          [0, 'easy', 'technical', 'What does a Common Table Expression (CTE) defined with WITH improve in analytical SQL?', ['Physical disk speed only', 'Query readability and modular step-by-step transformations', 'Network encryption', 'Automatic CSV export'], 1],
          [0, 'medium', 'technical', 'How does DENSE_RANK() differ from RANK() when two rows tie for first place?', ['DENSE_RANK skips rank 2; RANK assigns 2 next', 'DENSE_RANK assigns 2 to the next distinct value without gaps; RANK skips to 3', 'They behave identically', 'RANK requires no ORDER BY'], 1],
          [1, 'easy', 'technical', 'Which chart type is most appropriate for showing a metric trend across continuous monthly time periods?', ['Pie Chart', 'Line Chart', 'Radar Chart', 'Word Cloud'], 1],
          [1, 'medium', 'technical', 'Why should pie charts generally be avoided when comparing more than 5 categories with similar values?', ['They fail to load in browsers', 'Human eyes judge angles poorly compared to bar lengths', 'They require SQL joins', 'They cannot display percentages'], 1],
          [0, 'hard', 'technical', 'In SQL, which window clause computes a 7-day rolling sum ordered by date?', ['GROUP BY date', 'OVER (ORDER BY date ROWS BETWEEN 6 PRECEDING AND CURRENT ROW)', 'HAVING COUNT(*) = 7', 'PARTITION BY 7'], 1],
        ],
        texts: [
          [0, 'easy', 'technical', 'Explain the difference between GROUP BY and SQL window functions.', 'GROUP BY collapses rows into one summary row per group. Window functions compute aggregates or rankings across a frame of related rows while preserving individual row granularity.'],
          [1, 'medium', 'technical', 'What principles make an executive analytics dashboard actionable rather than cluttered?', 'Lead with clear KPIs tied to decisions, maintain consistent scales and zero baselines for bar charts, surface comparisons/targets, and organize drill-downs progressively.'],
          [0, 'hard', 'technical', 'How would you write a SQL query to identify the top 3 products by revenue within each region?', 'Use a CTE summing revenue per region and product, apply DENSE_RANK() OVER (PARTITION BY region ORDER BY revenue DESC) AS rnk, and filter WHERE rnk <= 3.'],
        ],
      },
    ],
  },
  {
    streamName: 'Artificial Intelligence & Machine Learning',
    subjects: [
      {
        name: 'Supervised & Unsupervised Learning',
        description: 'Regression, classification, clustering, bias-variance trade-off, and validation.',
        topics: ['Model Training & Bias-Variance', 'Evaluation Metrics & Clustering'],
        mcqs: [
          [0, 'easy', 'technical', 'Which issue occurs when a model memorizes noise in training data and performs poorly on unseen test data?', ['Underfitting', 'Overfitting', 'Feature Scaling', 'Gradient Clipping'], 1],
          [0, 'medium', 'technical', 'How does L1 (Lasso) regularization differ from L2 (Ridge) regularization?', ['L1 shrinks weights to zero enabling feature selection; L2 shrinks weights smoothly toward zero', 'L2 deletes features automatically', 'L1 is only for clustering', 'Neither affects model weights'], 0],
          [1, 'easy', 'technical', 'Why is Accuracy misleading on a highly imbalanced fraud detection dataset (99% non-fraud)?', ['Accuracy ignores true positives', 'Predicting the majority class always yields 99% accuracy while catching zero fraud', 'Precision cannot be computed', 'ROC curves require balanced labels'], 1],
          [1, 'medium', 'technical', 'Which metric balances Precision and Recall via their harmonic mean?', ['MSE', 'F1 Score', 'R-squared', 'Silhouette Score'], 1],
          [1, 'hard', 'technical', 'What is a key limitation of K-Means clustering?', ['It requires labeled targets', 'It assumes spherical clusters of similar size and is sensitive to initialization and k', 'It cannot handle numeric data', 'It takes exponential time per point'], 1],
        ],
        texts: [
          [0, 'easy', 'technical', 'Explain the bias-variance trade-off in machine learning.', 'High bias causes underfitting from overly simplistic assumptions; high variance causes overfitting from excessive sensitivity to training noise. Proper regularization, cross-validation, and model complexity balance both to minimize generalization error.'],
          [1, 'medium', 'technical', 'Why must data scaling and imputation parameters be fit only on the training fold inside cross-validation?', 'Fitting scalers or imputers on the full dataset leaks test-fold distribution information into training, producing overly optimistic evaluation metrics.'],
          [1, 'hard', 'technical', 'Compare Precision-Recall AUC and ROC-AUC for rare-event classification problems.', 'ROC-AUC can look artificially high when true negatives dominate. Precision-Recall AUC focuses directly on positive-class predictions without being diluted by massive negative counts.'],
        ],
      },
      {
        name: 'Deep Learning & NLP',
        description: 'Neural networks, backpropagation, transformers, and embeddings.',
        topics: ['Neural Networks & Optimization', 'Transformers & Language Models'],
        mcqs: [
          [0, 'easy', 'technical', 'Why are non-linear activation functions like ReLU essential between neural network layers?', ['They reduce parameter count', 'Without non-linearity, stacked linear layers collapse into a single linear transformation', 'They replace loss functions', 'They normalize image resolution'], 1],
          [0, 'medium', 'technical', 'What problem does Batch Normalization or Layer Normalization help mitigate during deep training?', ['Dataset labeling errors', 'Internal covariate shift and unstable gradients', 'Tokenization speed', 'Missing disk permissions'], 1],
          [1, 'medium', 'technical', 'What mechanism allows Transformer models to weigh relationships between distant tokens in parallel?', ['Recurrent hidden states', 'Self-attention', 'Max pooling', 'K-Nearest Neighbors'], 1],
          [0, 'hard', 'technical', 'Why can ReLU units suffer from the "dying ReLU" problem?', ['Output explodes to infinity', 'Neurons stuck in the negative region output zero gradient and stop updating weights', 'ReLU requires sigmoid labels', 'It works only on CPU'], 1],
          [1, 'hard', 'technical', 'How does Retrieval-Augmented Generation (RAG) reduce hallucinations in LLM applications?', ['By removing attention heads', 'By retrieving grounded external documents and injecting them into the prompt context', 'By training from scratch on every query', 'By disabling softmax'], 1],
        ],
        texts: [
          [0, 'easy', 'technical', 'Explain how backpropagation updates weights during neural network training.', 'During the forward pass, loss is computed from predictions. Backpropagation applies the chain rule backward from output to input layers to compute loss gradients with respect to each weight, which an optimizer uses to update parameters.'],
          [1, 'medium', 'technical', 'Why did Transformer architectures largely replace RNNs/LSTMs for long-sequence NLP tasks?', 'RNNs process tokens sequentially, limiting parallelization and struggling with very long-range dependencies. Self-attention computes token interactions directly in O(1) path length and parallelizes across GPUs.'],
          [1, 'hard', 'technical', 'How would you evaluate a RAG-based Q&A assistant in production?', 'Evaluate both retrieval quality (Recall@k, MRR) and generation quality (faithfulness/groundedness to retrieved context, answer relevance, latency, and human/LLM-as-judge rubrics).'],
        ],
      },
    ],
  },
  {
    streamName: 'Cybersecurity & Networking',
    subjects: [
      {
        name: 'Application & Network Security',
        description: 'OWASP Top 10, TLS encryption, authentication hardening, and firewalls.',
        topics: ['Web Vulnerabilities & OWASP', 'Cryptography & Network Defense'],
        mcqs: [
          [0, 'easy', 'technical', 'Which practice best prevents SQL Injection vulnerabilities?', ['String concatenation in queries', 'Parameterized queries / prepared statements', 'Disabling HTTPS', 'Client-side validation only'], 1],
          [0, 'medium', 'technical', 'What does Broken Access Control (IDOR) allow an attacker to do?', ['Guess DNS servers', 'Access or modify another user’s resource by tampering with an object identifier', 'Crack AES-256 keys in seconds', 'Flood Ethernet cables'], 1],
          [1, 'easy', 'technical', 'Which cryptographic mechanism ensures message integrity and verifies sender authenticity?', ['Base64 encoding', 'Digital signature', 'ROT13', 'Compression'], 1],
          [1, 'medium', 'technical', 'Why is bcrypt or Argon2 preferred over SHA-256 for storing user passwords?', ['SHA-256 cannot hash strings', 'Adaptive slow hashing with per-user salts resists GPU brute-force and rainbow-table attacks', 'bcrypt allows decrypting passwords easily', 'Argon2 skips salting'], 1],
          [1, 'hard', 'technical', 'What security property ensures past captured TLS traffic cannot be decrypted even if the server’s long-term private key is later compromised?', ['Symmetric padding', 'Perfect Forward Secrecy (ephemeral Diffie-Hellman)', 'HSTS preloading', 'DNSSEC'], 1],
        ],
        texts: [
          [0, 'easy', 'technical', 'Explain the Principle of Least Privilege with a practical software example.', 'Every user, service account, or process should receive only the minimum permissions necessary to perform its task—for example, a read-only reporting service using a DB user without DROP or UPDATE rights.'],
          [1, 'medium', 'technical', 'Describe how asymmetric and symmetric encryption work together during a TLS handshake.', 'Asymmetric cryptography (certificates and ephemeral key exchange) authenticates the server and safely establishes a shared session key; fast symmetric encryption (like AES-GCM) then encrypts the bulk application traffic.'],
          [0, 'hard', 'technical', 'How do you secure a Node.js REST API against common OWASP threats?', 'Enforce HTTPS, validate inputs strictly, use parameterized/ODM queries, apply bcrypt + short-lived JWTs, enforce RBAC on every route, set security headers (Helmet), rate-limit auth endpoints, and keep secrets out of source control.'],
        ],
      },
      {
        name: 'Ethical Hacking & Incident Response',
        description: 'Threat modeling, vulnerability assessment, SIEM logging, and incident containment.',
        topics: ['Reconnaissance & Threat Modeling', 'Incident Response Lifecycle'],
        mcqs: [
          [0, 'easy', 'technical', 'Which phase comes first in a structured penetration test?', ['Exploitation', 'Scope definition & Reconnaissance', 'Covering tracks', 'Privilege escalation'], 1],
          [0, 'medium', 'technical', 'What does CVSS measure in vulnerability management?', ['CPU temperature', 'Standardized severity score of a software vulnerability', 'Firewall throughput', 'Network cable length'], 1],
          [1, 'easy', 'technical', 'During an active ransomware incident, what is the immediate containment priority?', ['Reboot all domain controllers blindly', 'Isolate affected hosts from the network while preserving forensic evidence', 'Email the attacker immediately', 'Delete security logs'], 1],
          [1, 'medium', 'technical', 'Which system aggregates security logs from endpoints, firewalls, and apps to correlate alerts?', ['SIEM', 'DHCP', 'NAT', 'SMTP'], 0],
          [0, 'hard', 'technical', 'What is the goal of threat modeling (such as STRIDE) during design?', ['Writing marketing copy', 'Identifying spoofing, tampering, privilege escalation, and DoS risks before code is built', 'Replacing unit testing', 'Encrypting source files'], 1],
        ],
        texts: [
          [0, 'easy', 'technical', 'Distinguish between a Vulnerability Assessment and a Penetration Test.', 'A vulnerability assessment systematically scans and catalogs known weaknesses. A penetration test goes further by safely attempting to chain and exploit weaknesses to measure real business impact.'],
          [1, 'medium', 'technical', 'Outline the core phases of the NIST Incident Response lifecycle.', 'Preparation, Detection and Analysis, Containment/Eradication/Recovery, and Post-Incident Lessons Learned to strengthen controls against recurrence.'],
          [1, 'hard', 'hr', 'How would you communicate a critical security vulnerability to non-technical leadership?', 'Explain the business risk clearly without jargon, outline what data or systems are exposed, present immediate containment steps, and provide a realistic timeline for remediation.'],
        ],
      },
    ],
  },
  {
    streamName: 'Engineering',
    subjects: [
      {
        name: 'Engineering Mathematics & Modeling',
        description: 'Linear algebra, differential equations, probability, and numerical methods.',
        topics: ['Linear Algebra & Calculus', 'Numerical Methods & Optimization'],
        mcqs: [
          [0, 'easy', 'technical', 'When does a square matrix A have a unique inverse?', ['When its trace is zero', 'When its determinant is non-zero', 'When all entries are positive', 'Only when it is diagonal'], 1],
          [0, 'medium', 'technical', 'What geometric property do eigenvectors of a symmetric real matrix with distinct eigenvalues have?', ['They are parallel', 'They are mutually orthogonal', 'They always have zero length', 'They are complex conjugates'], 1],
          [1, 'easy', 'technical', 'Which numerical root-finding method uses tangent lines for rapid quadratic convergence near a simple root?', ['Bisection Method', 'Newton-Raphson Method', 'Simpson Rule', 'Euler Method'], 1],
          [1, 'medium', 'technical', 'Why is the Bisection Method guaranteed to converge if f(a) and f(b) have opposite signs on a continuous function?', ['By the Intermediate Value Theorem', 'By Taylor expansion', 'By Cramer Rule', 'By Fourier Transform'], 0],
          [0, 'hard', 'technical', 'What does the condition number of a linear system measure?', ['Number of equations', 'Sensitivity of the solution to small perturbations in input data', 'Memory footprint in bytes', 'Execution thread count'], 1],
        ],
        texts: [
          [0, 'easy', 'technical', 'Explain the physical or engineering meaning of eigenvalues and eigenvectors.', 'Eigenvectors represent directions that remain invariant under a linear transformation, scaled only by their eigenvalues—fundamental in vibration modes, principal stress axes, and PCA.'],
          [1, 'medium', 'technical', 'Compare explicit and implicit numerical integration methods for differential equations.', 'Explicit methods compute the next state directly from current values and are cheap per step but face strict step-size stability limits on stiff systems. Implicit methods solve an equation per step, offering far superior stability.'],
          [1, 'hard', 'technical', 'How do you verify that an engineering simulation model is trustworthy before making design decisions?', 'Perform verification (checking numerical convergence, mesh/time-step independence, and conservation laws) and validation against physical experiments or benchmark analytical solutions.'],
        ],
      },
      {
        name: 'Systems Engineering & Problem Solving',
        description: 'Requirements analysis, reliability engineering, trade-off analysis, and safety.',
        topics: ['Requirements & Trade-Offs', 'Reliability & Failure Analysis'],
        mcqs: [
          [0, 'easy', 'technical', 'What is the purpose of FMEA (Failure Modes and Effects Analysis)?', ['Graphic logo design', 'Systematically identifying potential failure modes, causes, and severity before deployment', 'Payroll calculation', 'Network cabling'], 1],
          [0, 'medium', 'technical', 'In reliability engineering, what does MTBF stand for?', ['Maximum Torque Before Fracture', 'Mean Time Between Failures', 'Minimum Thermal Budget Factor', 'Mean Testing Benchmark Frequency'], 1],
          [1, 'easy', 'technical', 'How does adding parallel redundancy affect overall system reliability?', ['Decreases reliability', 'Increases reliability by providing backup paths if one component fails', 'Eliminates all maintenance', 'Doubles failure rate'], 1],
          [1, 'medium', 'technical', 'Which diagram maps root causes across categories such as People, Process, Equipment, and Materials?', ['Ishikawa (Fishbone) Diagram', 'Gantt Chart', 'Pie Chart', 'Scatter Plot'], 0],
          [0, 'hard', 'hr', 'When two engineering constraints conflict (e.g., weight vs. durability), how should you present a recommendation?', ['Pick one arbitrarily', 'Quantify trade-offs against stakeholder requirements using a decision matrix and explain assumptions clearly', 'Ignore the weight limit', 'Delay indefinitely'], 1],
        ],
        texts: [
          [0, 'easy', 'technical', 'Explain the difference between functional and non-functional engineering requirements.', 'Functional requirements define what a system must do (behaviors and outputs), whereas non-functional requirements define how well it performs (reliability, safety, latency, cost, and maintainability).'],
          [1, 'medium', 'technical', 'How does Root Cause Analysis (5 Whys) prevent recurring engineering failures?', 'By asking why iteratively past immediate symptoms until uncovering underlying process, design, or tooling causes, corrective actions eliminate the source rather than patching symptoms.'],
          [1, 'medium', 'hr', 'Describe a technical project where constraints forced you to redesign your initial approach.', 'Explain the original plan, the limiting constraint discovered, how you evaluated alternatives, and the measurable outcome of the revised solution.'],
        ],
      },
    ],
  },
  {
    streamName: 'Electronics & Telecommunications',
    subjects: [
      {
        name: 'Digital Electronics & Microprocessors',
        description: 'Logic gates, flip-flops, FSMs, microcontrollers, and embedded interfacing.',
        topics: ['Combinational & Sequential Logic', 'Microcontrollers & Interfacing'],
        mcqs: [
          [0, 'easy', 'technical', 'Which logic gate outputs LOW only when all of its inputs are HIGH?', ['NOR', 'NAND', 'XOR', 'XNOR'], 1],
          [0, 'medium', 'technical', 'What distinguishes a sequential circuit from a combinational circuit?', ['Sequential circuits use only AND gates', 'Sequential outputs depend on both current inputs and stored past state', 'Combinational circuits need a clock signal', 'Sequential circuits have no feedback'], 1],
          [1, 'easy', 'technical', 'Which serial communication protocol uses SDA and SCL lines to connect multiple peripheral sensors?', ['SPI', 'I2C', 'UART', 'RS-232'], 1],
          [1, 'medium', 'technical', 'What problem does metastability cause in digital flip-flops?', ['Excessive battery charging', 'Unpredictable output when setup or hold timing requirements are violated near a clock edge', 'Overheating of resistors', 'UART baud mismatch'], 1],
          [1, 'hard', 'technical', 'Why does SPI typically achieve higher throughput than I2C for short-distance board communication?', ['SPI uses full-duplex push-pull signaling without start/ack address overhead per byte', 'SPI operates without clock lines', 'I2C is analog only', 'SPI uses 220V power'], 0],
        ],
        texts: [
          [0, 'easy', 'technical', 'Compare latches and edge-triggered flip-flops.', 'Latches are level-sensitive and transparent whenever the enable signal is active, whereas flip-flops sample inputs only on a rising or falling clock edge, making synchronous timing analysis reliable.'],
          [1, 'medium', 'technical', 'Explain how interrupts improve embedded microcontroller efficiency compared to polling.', 'Polling wastes CPU cycles repeatedly checking status flags. Interrupts allow the CPU to run main tasks or sleep until an external event triggers an ISR immediately.'],
          [1, 'hard', 'technical', 'How do you handle switch bounce in embedded hardware or firmware?', 'Use an RC low-pass filter/Schmitt trigger in hardware or debounce in firmware by waiting 10–30 ms after a state edge before confirming the transition.'],
        ],
      },
      {
        name: 'Signals, Systems & Communication',
        description: 'Sampling theorem, modulation techniques, SNR, and wireless links.',
        topics: ['Signals & Sampling', 'Modulation & Wireless Communication'],
        mcqs: [
          [0, 'easy', 'technical', 'According to the Nyquist-Shannon sampling theorem, what minimum sampling rate avoids aliasing?', ['Equal to maximum signal frequency', 'At least twice the highest signal frequency component', 'Half the signal frequency', 'Ten times the carrier'], 1],
          [0, 'medium', 'technical', 'What happens when a band-limited signal is undersampled?', ['Signal amplification', 'Spectral overlap (aliasing) distorting reconstructed frequencies', 'Zero quantization noise', 'Increased bandwidth'], 1],
          [1, 'easy', 'technical', 'Which modulation technique encodes data by varying the phase of a carrier wave?', ['AM', 'ASK', 'PSK', 'PWM'], 2],
          [1, 'medium', 'technical', 'Why is OFDM widely used in Wi-Fi, 4G LTE, and 5G networks?', ['It uses no antennas', 'Orthogonal subcarriers provide high spectral efficiency and resilience against multipath fading', 'It eliminates encryption', 'It works only on fiber optic cables'], 1],
          [1, 'hard', 'technical', 'According to Shannon-Hartley theorem, channel capacity increases logarithmically with which quantity?', ['Signal-to-Noise Ratio (1 + S/N)', 'Cable diameter', 'Packet header size', 'Antenna weight'], 0],
        ],
        texts: [
          [0, 'easy', 'technical', 'Explain aliasing and how anti-aliasing filters prevent it.', 'Aliasing occurs when high-frequency components fold into lower frequencies during sampling below Nyquist rate. An analog low-pass anti-aliasing filter attenuates frequencies above fs/2 prior to ADC conversion.'],
          [1, 'medium', 'technical', 'Compare analog modulation (AM/FM) with digital modulation (QAM/PSK).', 'Analog modulation maps continuous baseband waveforms onto carrier amplitude or frequency. Digital modulation maps discrete bit symbols onto amplitude/phase constellations, enabling error correction and higher spectral efficiency.'],
          [1, 'hard', 'technical', 'What is multipath fading in wireless channels, and how do MIMO and diversity combat it?', 'Multipath propagation causes delayed signal copies to interfere destructively. Spatial diversity and MIMO use multiple antennas to capture independent fading paths or transmit parallel spatial streams.'],
        ],
      },
    ],
  },
];

module.exports = CURRICULUM_PART_1;

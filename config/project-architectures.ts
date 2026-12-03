import type { ArchNode, ArchEdge } from "./case-study-data";

/** Project-specific flows based on the portfolio’s recorded implementation details. */
export const projectArchitectures: Record<string, { nodes: ArchNode[]; edges: ArchEdge[] }> = {
  "satyam-journal-portal": {
    "nodes": [
      {
        "id": "web",
        "label": "Journal portal",
        "tech": "React · TypeScript · Vite",
        "category": "CLIENT",
        "role": "Journal portal",
        "detail": "Browse journal information, submit manuscripts, and use the editorial interface.",
        "inputs": [
          "Reader and author actions"
        ],
        "outputs": [
          "Journal requests",
          "Manuscript submissions"
        ],
        "iconKey": "react",
        "color": "#F25C2A",
        "x": 0,
        "y": 0
      },
      {
        "id": "api",
        "label": "Submission and review API",
        "tech": "Node.js · Express",
        "category": "SERVER",
        "role": "Submission and review API",
        "detail": "Authentication middleware and MVC route handlers manage submissions and blind peer-review workflows.",
        "inputs": [
          "Authenticated requests",
          "Uploaded manuscripts"
        ],
        "outputs": [
          "Review state",
          "Journal responses"
        ],
        "iconKey": "express",
        "color": "#8B7BD6",
        "x": 0,
        "y": 0
      },
      {
        "id": "db",
        "label": "Journal records",
        "tech": "SQLite",
        "category": "PERSISTENCE",
        "role": "Journal records",
        "detail": "Stores the application’s journal and submission records.",
        "inputs": [
          "Validated record changes"
        ],
        "outputs": [
          "Journal and submission data"
        ],
        "iconKey": "sqlite",
        "color": "#3B9A7C",
        "x": 0,
        "y": 0
      },
      {
        "id": "files",
        "label": "Manuscript uploads",
        "tech": "File upload handling",
        "category": "ARTWORK / FILES",
        "role": "Manuscript uploads",
        "detail": "The manuscript submission flow accepts files for editorial review.",
        "inputs": [
          "Submitted manuscript files"
        ],
        "outputs": [
          "Manuscript attachments"
        ],
        "iconKey": "file",
        "color": "#C38A42",
        "x": 0,
        "y": 0
      }
    ],
    "edges": [
      {
        "from": "web",
        "to": "api",
        "label": "Submit / review",
        "protocol": "REST",
        "payload": "Journal queries, manuscript submissions, review actions"
      },
      {
        "from": "api",
        "to": "db",
        "label": "Read / write",
        "protocol": "SQLite",
        "payload": "Application records"
      },
      {
        "from": "api",
        "to": "files",
        "label": "Handle upload",
        "protocol": "File upload",
        "payload": "Manuscript attachment"
      }
    ]
  },
  "mba-library": {
    "nodes": [
      {
        "id": "web",
        "label": "Student and faculty portal",
        "tech": "React · Tailwind CSS",
        "category": "CLIENT",
        "role": "Student and faculty portal",
        "detail": "Presents the library collection, live notices, and resource information.",
        "inputs": [
          "Library visitors"
        ],
        "outputs": [
          "Library queries",
          "Resource navigation"
        ],
        "iconKey": "react",
        "color": "#F25C2A",
        "x": 0,
        "y": 0
      },
      {
        "id": "api",
        "label": "Library REST API",
        "tech": "Node.js · Express",
        "category": "SERVER",
        "role": "Library REST API",
        "detail": "Serves the dynamic notices and library collection statistics used by the portal.",
        "inputs": [
          "Library queries"
        ],
        "outputs": [
          "Notices and collection data"
        ],
        "iconKey": "express",
        "color": "#8B7BD6",
        "x": 0,
        "y": 0
      },
      {
        "id": "db",
        "label": "Library collection data",
        "tech": "MongoDB",
        "category": "PERSISTENCE",
        "role": "Library collection data",
        "detail": "Persists library records used by the collection statistics and information pages.",
        "inputs": [
          "Library record changes"
        ],
        "outputs": [
          "Collection and notice records"
        ],
        "iconKey": "mongodb",
        "color": "#3B9A7C",
        "x": 0,
        "y": 0
      },
      {
        "id": "resources",
        "label": "External learning resources",
        "tech": "EBSCO · NDL · SWAYAM · NPTEL",
        "category": "EXTERNAL RESOURCES",
        "role": "External learning resources",
        "detail": "The portal gives users information and access links to academic resource providers; these are external destinations, not an ingestion pipeline.",
        "inputs": [
          "Resource navigation"
        ],
        "outputs": [
          "External resource access"
        ],
        "iconKey": "globe",
        "color": "#4D9EA7",
        "x": 0,
        "y": 0
      }
    ],
    "edges": [
      {
        "from": "web",
        "to": "api",
        "label": "Load library data",
        "protocol": "REST",
        "payload": "Notices and collection information"
      },
      {
        "from": "api",
        "to": "db",
        "label": "Query records",
        "protocol": "MongoDB",
        "payload": "Collection and notices"
      },
      {
        "from": "web",
        "to": "resources",
        "label": "Open resources",
        "protocol": "External links",
        "payload": "Academic resource destinations"
      }
    ]
  },
  "clix": {
    "nodes": [
      {
        "id": "web",
        "label": "URL management dashboard",
        "tech": "React · React Router",
        "category": "CLIENT",
        "role": "URL management dashboard",
        "detail": "Authenticated users manage URLs and view their analytics; administrators have a separate management scope.",
        "inputs": [
          "User actions"
        ],
        "outputs": [
          "URL commands",
          "Analytics queries"
        ],
        "iconKey": "react",
        "color": "#F25C2A",
        "x": 0,
        "y": 0
      },
      {
        "id": "api",
        "label": "Short-link and redirect API",
        "tech": "Node.js · Express",
        "category": "SERVER",
        "role": "Short-link and redirect API",
        "detail": "Creates short links, resolves redirects, records clicks, and serves scoped management and analytics requests.",
        "inputs": [
          "URL requests",
          "Public redirect requests"
        ],
        "outputs": [
          "Short links",
          "Redirects",
          "Analytics"
        ],
        "iconKey": "express",
        "color": "#8B7BD6",
        "x": 0,
        "y": 0
      },
      {
        "id": "auth",
        "label": "Authentication and role checks",
        "tech": "JWT",
        "category": "AUTHENTICATION",
        "role": "Authentication and role checks",
        "detail": "Tokens and server-side role checks protect user-owned URLs and administrator workflows.",
        "inputs": [
          "Session token"
        ],
        "outputs": [
          "Verified user and role"
        ],
        "iconKey": "shield",
        "color": "#C38A42",
        "x": 0,
        "y": 0
      },
      {
        "id": "db",
        "label": "URL and click records",
        "tech": "MongoDB · Mongoose",
        "category": "PERSISTENCE",
        "role": "URL and click records",
        "detail": "Stores URLs, user associations, and click data for management and analytics.",
        "inputs": [
          "Validated URL and click records"
        ],
        "outputs": [
          "Redirect targets",
          "Click statistics"
        ],
        "iconKey": "mongodb",
        "color": "#3B9A7C",
        "x": 0,
        "y": 0
      },
      {
        "id": "ids",
        "label": "Short-code generation",
        "tech": "shortid",
        "category": "IDENTIFIERS",
        "role": "Short-code generation",
        "detail": "Generates identifiers used in the public short-link route.",
        "inputs": [
          "New URL request"
        ],
        "outputs": [
          "Short identifier"
        ],
        "iconKey": "code",
        "color": "#4D9EA7",
        "x": 0,
        "y": 0
      },
      {
        "id": "charts",
        "label": "Analytics presentation",
        "tech": "Recharts",
        "category": "VISUALIZATION",
        "role": "Analytics presentation",
        "detail": "Renders the dashboard’s click analytics in the React interface.",
        "inputs": [
          "Dashboard analytics"
        ],
        "outputs": [
          "Charts"
        ],
        "iconKey": "chart",
        "color": "#C57381",
        "x": 0,
        "y": 0
      }
    ],
    "edges": [
      {
        "from": "web",
        "to": "api",
        "label": "Manage links",
        "protocol": "REST",
        "payload": "URLs and analytics requests"
      },
      {
        "from": "api",
        "to": "auth",
        "label": "Verify access",
        "protocol": "JWT",
        "payload": "Session and role"
      },
      {
        "from": "api",
        "to": "ids",
        "label": "Generate code",
        "protocol": "Library call",
        "payload": "Short-link identifier"
      },
      {
        "from": "api",
        "to": "db",
        "label": "Persist / resolve",
        "protocol": "MongoDB",
        "payload": "Links and clicks"
      },
      {
        "from": "web",
        "to": "charts",
        "label": "Render analytics",
        "protocol": "React data binding",
        "payload": "Click statistics"
      }
    ]
  },
  "vibeStudio": {
    "nodes": [
      {
        "id": "cli",
        "label": "Interactive terminal",
        "tech": "Node.js · Inquirer",
        "category": "CLIENT",
        "role": "Interactive terminal",
        "detail": "A terminal interface collects prompts and automation instructions.",
        "inputs": [
          "CLI input"
        ],
        "outputs": [
          "Prompt and command requests"
        ],
        "iconKey": "node",
        "color": "#F25C2A",
        "x": 0,
        "y": 0
      },
      {
        "id": "plugins",
        "label": "Plugin workflow",
        "tech": "JavaScript · Node.js",
        "category": "ORCHESTRATION",
        "role": "Plugin workflow",
        "detail": "Modular plugins connect AI tasks with supported shell automation.",
        "inputs": [
          "CLI request"
        ],
        "outputs": [
          "AI calls",
          "Shell actions"
        ],
        "iconKey": "node",
        "color": "#8B7BD6",
        "x": 0,
        "y": 0
      },
      {
        "id": "llm",
        "label": "Language-model provider",
        "tech": "Groq API",
        "category": "AI SERVICE",
        "role": "Language-model provider",
        "detail": "Executes the language-model requests used by the terminal’s productivity workflows.",
        "inputs": [
          "Prompt and context"
        ],
        "outputs": [
          "Model response"
        ],
        "iconKey": "llm",
        "color": "#4D9EA7",
        "x": 0,
        "y": 0
      },
      {
        "id": "shell",
        "label": "Shell automation",
        "tech": "Shell commands",
        "category": "EXECUTION",
        "role": "Shell automation",
        "detail": "Runs the command-oriented automation exposed by the CLI plugins.",
        "inputs": [
          "Automation request"
        ],
        "outputs": [
          "Command output"
        ],
        "iconKey": "terminal",
        "color": "#C38A42",
        "x": 0,
        "y": 0
      },
      {
        "id": "runtime",
        "label": "Container runtime",
        "tech": "Docker",
        "category": "DEPLOYMENT",
        "role": "Container runtime",
        "detail": "Packages the application and its runtime dependencies for consistent execution.",
        "inputs": [
          "Application runtime"
        ],
        "outputs": [
          "Containerized CLI environment"
        ],
        "iconKey": "docker",
        "color": "#3B9A7C",
        "x": 0,
        "y": 0
      }
    ],
    "edges": [
      {
        "from": "cli",
        "to": "plugins",
        "label": "Dispatch command",
        "protocol": "Local call",
        "payload": "Prompt or plugin action"
      },
      {
        "from": "plugins",
        "to": "llm",
        "label": "Generate response",
        "protocol": "HTTPS",
        "payload": "Model prompt"
      },
      {
        "from": "plugins",
        "to": "shell",
        "label": "Execute action",
        "protocol": "Shell",
        "payload": "Automation command"
      },
      {
        "from": "runtime",
        "to": "cli",
        "label": "Host application",
        "protocol": "Container runtime",
        "payload": "Node.js environment"
      }
    ]
  },
  "chatbot": {
    "nodes": [
      {
        "id": "web",
        "label": "Chat interface",
        "tech": "React · Tailwind CSS",
        "category": "CLIENT",
        "role": "Chat interface",
        "detail": "Collects user messages and displays assistant replies in a responsive interface.",
        "inputs": [
          "User message"
        ],
        "outputs": [
          "Chat event"
        ],
        "iconKey": "react",
        "color": "#F25C2A",
        "x": 0,
        "y": 0
      },
      {
        "id": "socket",
        "label": "Realtime message channel",
        "tech": "Socket.io",
        "category": "REALTIME",
        "role": "Realtime message channel",
        "detail": "Carries chat messages and reply events between the browser and backend.",
        "inputs": [
          "Client message",
          "Assistant reply"
        ],
        "outputs": [
          "Realtime events"
        ],
        "iconKey": "socket",
        "color": "#4D9EA7",
        "x": 0,
        "y": 0
      },
      {
        "id": "api",
        "label": "Chat orchestration",
        "tech": "Node.js · Express",
        "category": "SERVER",
        "role": "Chat orchestration",
        "detail": "Handles incoming chat requests and calls the configured language-model provider.",
        "inputs": [
          "Chat messages"
        ],
        "outputs": [
          "Model request",
          "Assistant reply"
        ],
        "iconKey": "express",
        "color": "#8B7BD6",
        "x": 0,
        "y": 0
      },
      {
        "id": "llm",
        "label": "Configured language model",
        "tech": "Groq / Gemini / OpenAI API",
        "category": "AI SERVICE",
        "role": "Configured language model",
        "detail": "The project metadata lists these provider integrations; the backend uses the configured LLM API.",
        "inputs": [
          "Conversation context"
        ],
        "outputs": [
          "Generated response"
        ],
        "iconKey": "llm",
        "color": "#C38A42",
        "x": 0,
        "y": 0
      }
    ],
    "edges": [
      {
        "from": "web",
        "to": "socket",
        "label": "Send message",
        "protocol": "Socket.io",
        "payload": "Chat event"
      },
      {
        "from": "socket",
        "to": "api",
        "label": "Handle message",
        "protocol": "Server event",
        "payload": "User text and context"
      },
      {
        "from": "api",
        "to": "llm",
        "label": "Generate reply",
        "protocol": "HTTPS",
        "payload": "LLM request"
      },
      {
        "from": "api",
        "to": "socket",
        "label": "Publish reply",
        "protocol": "Server event",
        "payload": "Assistant response"
      },
      {
        "from": "socket",
        "to": "web",
        "label": "Deliver reply",
        "protocol": "Socket.io",
        "payload": "Chat update"
      }
    ]
  },
  "book-review": {
    "nodes": [
      {
        "id": "web",
        "label": "Books and reviews interface",
        "tech": "React · Tailwind CSS",
        "category": "CLIENT",
        "role": "Books and reviews interface",
        "detail": "Users browse books, submit reviews and ratings, and manage their content.",
        "inputs": [
          "Reader actions"
        ],
        "outputs": [
          "Book and review requests"
        ],
        "iconKey": "react",
        "color": "#F25C2A",
        "x": 0,
        "y": 0
      },
      {
        "id": "api",
        "label": "Book and review REST API",
        "tech": "Node.js · Express",
        "category": "SERVER",
        "role": "Book and review REST API",
        "detail": "Handles CRUD for books and reviews, rating operations, and authenticated access.",
        "inputs": [
          "CRUD requests"
        ],
        "outputs": [
          "Books, reviews, and ratings"
        ],
        "iconKey": "express",
        "color": "#8B7BD6",
        "x": 0,
        "y": 0
      },
      {
        "id": "auth",
        "label": "Session validation",
        "tech": "JWT",
        "category": "AUTHENTICATION",
        "role": "Session validation",
        "detail": "Validates the authentication token used for protected review and book actions.",
        "inputs": [
          "Session token"
        ],
        "outputs": [
          "Verified identity"
        ],
        "iconKey": "shield",
        "color": "#C38A42",
        "x": 0,
        "y": 0
      },
      {
        "id": "db",
        "label": "Book and review records",
        "tech": "MongoDB",
        "category": "PERSISTENCE",
        "role": "Book and review records",
        "detail": "Persists the books, reviews, ratings, and associated application records.",
        "inputs": [
          "Validated records"
        ],
        "outputs": [
          "Book and review data"
        ],
        "iconKey": "mongodb",
        "color": "#3B9A7C",
        "x": 0,
        "y": 0
      }
    ],
    "edges": [
      {
        "from": "web",
        "to": "api",
        "label": "Browse / review",
        "protocol": "REST",
        "payload": "Books, reviews, ratings"
      },
      {
        "from": "api",
        "to": "auth",
        "label": "Verify session",
        "protocol": "JWT",
        "payload": "Token"
      },
      {
        "from": "api",
        "to": "db",
        "label": "Read / write",
        "protocol": "MongoDB",
        "payload": "Books and review records"
      }
    ]
  },
  "newnaanstop": {
    "nodes": [
      {
        "id": "web",
        "label": "Recipe discovery interface",
        "tech": "React · Tailwind CSS",
        "category": "CLIENT",
        "role": "Recipe discovery interface",
        "detail": "Presents recipe suggestions, recipe imagery, and video integrations.",
        "inputs": [
          "Recipe query"
        ],
        "outputs": [
          "Recipe request",
          "Video navigation"
        ],
        "iconKey": "react",
        "color": "#F25C2A",
        "x": 0,
        "y": 0
      },
      {
        "id": "api",
        "label": "Recipe integration layer",
        "tech": "Node.js",
        "category": "SERVER",
        "role": "Recipe integration layer",
        "detail": "Coordinates the AI recipe and image integrations described by the project.",
        "inputs": [
          "Recipe query"
        ],
        "outputs": [
          "Recipe and image data"
        ],
        "iconKey": "node",
        "color": "#8B7BD6",
        "x": 0,
        "y": 0
      },
      {
        "id": "ai",
        "label": "Recipe suggestions",
        "tech": "Gemini API",
        "category": "AI SERVICE",
        "role": "Recipe suggestions",
        "detail": "Generates recipe suggestions from the requested context.",
        "inputs": [
          "Recipe prompt"
        ],
        "outputs": [
          "Suggested recipes"
        ],
        "iconKey": "gemini",
        "color": "#C38A42",
        "x": 0,
        "y": 0
      },
      {
        "id": "images",
        "label": "Food imagery",
        "tech": "Foodish",
        "category": "EXTERNAL API",
        "role": "Food imagery",
        "detail": "Supplies food images used by the recipe experience.",
        "inputs": [
          "Image request"
        ],
        "outputs": [
          "Food image"
        ],
        "iconKey": "image",
        "color": "#4D9EA7",
        "x": 0,
        "y": 0
      },
      {
        "id": "video",
        "label": "Recipe videos",
        "tech": "YouTube",
        "category": "EXTERNAL CONTENT",
        "role": "Recipe videos",
        "detail": "Provides the project’s recipe video integration.",
        "inputs": [
          "Recipe video navigation"
        ],
        "outputs": [
          "Video content"
        ],
        "iconKey": "youtube",
        "color": "#3B9A7C",
        "x": 0,
        "y": 0
      }
    ],
    "edges": [
      {
        "from": "web",
        "to": "api",
        "label": "Request recipes",
        "protocol": "Application request",
        "payload": "Recipe query"
      },
      {
        "from": "api",
        "to": "ai",
        "label": "Generate suggestions",
        "protocol": "HTTPS",
        "payload": "Recipe prompt"
      },
      {
        "from": "api",
        "to": "images",
        "label": "Load food imagery",
        "protocol": "HTTPS",
        "payload": "Image data"
      },
      {
        "from": "web",
        "to": "video",
        "label": "Explore video",
        "protocol": "Video integration",
        "payload": "Recipe video"
      }
    ]
  },
  "snippetly": {
    "nodes": [
      {
        "id": "web",
        "label": "Snippet workspace",
        "tech": "React",
        "category": "CLIENT",
        "role": "Snippet workspace",
        "detail": "The browser interface supports creating, editing, deleting, searching, and filtering snippets.",
        "inputs": [
          "Snippet edits",
          "Search query"
        ],
        "outputs": [
          "State updates"
        ],
        "iconKey": "react",
        "color": "#F25C2A",
        "x": 0,
        "y": 0
      },
      {
        "id": "state",
        "label": "Snippet collection state",
        "tech": "JavaScript",
        "category": "CLIENT STATE",
        "role": "Snippet collection state",
        "detail": "Client-side application state drives snippet CRUD and filtering. The project metadata does not identify a separate backend or database.",
        "inputs": [
          "Snippet operations"
        ],
        "outputs": [
          "Visible snippet collection"
        ],
        "iconKey": "javascript",
        "color": "#8B7BD6",
        "x": 0,
        "y": 0
      },
      {
        "id": "syntax",
        "label": "Code presentation",
        "tech": "JavaScript",
        "category": "PRESENTATION",
        "role": "Code presentation",
        "detail": "Renders the selected snippet with syntax highlighting. No specific highlighting library is claimed in the project metadata.",
        "inputs": [
          "Selected snippet"
        ],
        "outputs": [
          "Highlighted code"
        ],
        "iconKey": "code",
        "color": "#4D9EA7",
        "x": 0,
        "y": 0
      }
    ],
    "edges": [
      {
        "from": "web",
        "to": "state",
        "label": "Create / edit / filter",
        "protocol": "Client state",
        "payload": "Snippet operations"
      },
      {
        "from": "state",
        "to": "syntax",
        "label": "Select snippet",
        "protocol": "Client data",
        "payload": "Snippet source"
      },
      {
        "from": "syntax",
        "to": "web",
        "label": "Render code",
        "protocol": "React rendering",
        "payload": "Highlighted snippet"
      }
    ]
  },
  "adopt-me": {
    "nodes": [
      {
        "id": "web",
        "label": "Adoption search and profiles",
        "tech": "React · Tailwind CSS",
        "category": "CLIENT",
        "role": "Adoption search and profiles",
        "detail": "Users search by location, browse pet details, and manage their profiles and listings.",
        "inputs": [
          "Location query",
          "Profile and listing actions"
        ],
        "outputs": [
          "Application requests"
        ],
        "iconKey": "react",
        "color": "#F25C2A",
        "x": 0,
        "y": 0
      },
      {
        "id": "api",
        "label": "Pet listing and adoption API",
        "tech": "Node.js · Express",
        "category": "SERVER",
        "role": "Pet listing and adoption API",
        "detail": "Handles pet listing CRUD, profile management, adoption workflows, and location-based search.",
        "inputs": [
          "Search and authenticated actions"
        ],
        "outputs": [
          "Pet results",
          "Updated listings"
        ],
        "iconKey": "express",
        "color": "#8B7BD6",
        "x": 0,
        "y": 0
      },
      {
        "id": "auth",
        "label": "Account access checks",
        "tech": "Server authentication",
        "category": "AUTHENTICATION",
        "role": "Account access checks",
        "detail": "The application’s authentication protects account and listing-management actions. The project description does not specify a token provider.",
        "inputs": [
          "Account session"
        ],
        "outputs": [
          "Authorized account actions"
        ],
        "iconKey": "shield",
        "color": "#C38A42",
        "x": 0,
        "y": 0
      },
      {
        "id": "db",
        "label": "Pet and user records",
        "tech": "MongoDB",
        "category": "PERSISTENCE",
        "role": "Pet and user records",
        "detail": "Stores the user and pet records used by profiles, listings, and discovery.",
        "inputs": [
          "Validated records"
        ],
        "outputs": [
          "Users and available pets"
        ],
        "iconKey": "mongodb",
        "color": "#3B9A7C",
        "x": 0,
        "y": 0
      }
    ],
    "edges": [
      {
        "from": "web",
        "to": "api",
        "label": "Search / manage",
        "protocol": "REST",
        "payload": "Location, profile, and listing requests"
      },
      {
        "from": "api",
        "to": "auth",
        "label": "Verify account",
        "protocol": "Authentication",
        "payload": "Session"
      },
      {
        "from": "api",
        "to": "db",
        "label": "Query / persist",
        "protocol": "MongoDB",
        "payload": "User and pet records"
      }
    ]
  },
  "n8n-drive-whatsapp": {
    "nodes": [
      {
        "id": "trigger",
        "label": "Workflow trigger",
        "tech": "Webhook",
        "category": "INPUT",
        "role": "Workflow trigger",
        "detail": "Starts the automated file-discovery and messaging workflow.",
        "inputs": [
          "Webhook event"
        ],
        "outputs": [
          "Workflow execution"
        ],
        "iconKey": "webhook",
        "color": "#F25C2A",
        "x": 0,
        "y": 0
      },
      {
        "id": "workflow",
        "label": "Automation workflow",
        "tech": "n8n",
        "category": "ORCHESTRATION",
        "role": "Automation workflow",
        "detail": "Coordinates file search, result handling, and the message-delivery action.",
        "inputs": [
          "Trigger and search context"
        ],
        "outputs": [
          "Drive lookup",
          "Message payload"
        ],
        "iconKey": "workflow",
        "color": "#8B7BD6",
        "x": 0,
        "y": 0
      },
      {
        "id": "drive",
        "label": "File discovery",
        "tech": "Google Drive API",
        "category": "EXTERNAL API",
        "role": "File discovery",
        "detail": "Looks up Drive files or folders and returns their metadata and sharing links.",
        "inputs": [
          "File or folder query"
        ],
        "outputs": [
          "File metadata and links"
        ],
        "iconKey": "drive",
        "color": "#C38A42",
        "x": 0,
        "y": 0
      },
      {
        "id": "bridge",
        "label": "WhatsApp bridge",
        "tech": "Node.js · Baileys",
        "category": "MESSAGING",
        "role": "WhatsApp bridge",
        "detail": "Formats and sends file information and links through the WhatsApp integration.",
        "inputs": [
          "Message payload"
        ],
        "outputs": [
          "WhatsApp message"
        ],
        "iconKey": "whatsapp",
        "color": "#3B9A7C",
        "x": 0,
        "y": 0
      },
      {
        "id": "chat",
        "label": "Recipient conversation",
        "tech": "WhatsApp",
        "category": "DESTINATION",
        "role": "Recipient conversation",
        "detail": "Receives the file details and Drive links delivered by the workflow.",
        "inputs": [
          "WhatsApp message"
        ],
        "outputs": [
          "Readable file notification"
        ],
        "iconKey": "whatsapp",
        "color": "#4D9EA7",
        "x": 0,
        "y": 0
      }
    ],
    "edges": [
      {
        "from": "trigger",
        "to": "workflow",
        "label": "Start workflow",
        "protocol": "Webhook",
        "payload": "Search context"
      },
      {
        "from": "workflow",
        "to": "drive",
        "label": "Search files",
        "protocol": "Google Drive API",
        "payload": "File / folder query"
      },
      {
        "from": "drive",
        "to": "workflow",
        "label": "Return metadata",
        "protocol": "API response",
        "payload": "File names and links"
      },
      {
        "from": "workflow",
        "to": "bridge",
        "label": "Prepare delivery",
        "protocol": "Workflow action",
        "payload": "File details and links"
      },
      {
        "from": "bridge",
        "to": "chat",
        "label": "Send message",
        "protocol": "Baileys",
        "payload": "WhatsApp notification"
      }
    ]
  },
  "p2p-file-share": {
    "nodes": [
      {
        "id": "sender",
        "label": "Sending browser",
        "tech": "JavaScript · Blob APIs",
        "category": "PEER",
        "role": "Sending browser",
        "detail": "Chunks the selected file into 16 KB packets for direct peer transfer.",
        "inputs": [
          "Local file"
        ],
        "outputs": [
          "SDP / ICE",
          "Binary file chunks"
        ],
        "iconKey": "javascript",
        "color": "#F25C2A",
        "x": 0,
        "y": 0
      },
      {
        "id": "signal",
        "label": "Room and connection signalling",
        "tech": "FastAPI · WebSockets",
        "category": "SIGNALLING ONLY",
        "role": "Room and connection signalling",
        "detail": "Exchanges SDP offers, answers, and ICE candidates. The signalling server does not receive the file bytes.",
        "inputs": [
          "Peer connection metadata"
        ],
        "outputs": [
          "Peer discovery and negotiation"
        ],
        "iconKey": "fastapi",
        "color": "#8B7BD6",
        "x": 0,
        "y": 0
      },
      {
        "id": "channel",
        "label": "Peer-to-peer transport",
        "tech": "WebRTC DataChannel",
        "category": "DIRECT DATA PATH",
        "role": "Peer-to-peer transport",
        "detail": "Carries file packets directly between the connected browsers without server-side file storage.",
        "inputs": [
          "Binary file chunks"
        ],
        "outputs": [
          "Peer-delivered packets"
        ],
        "iconKey": "webrtc",
        "color": "#4D9EA7",
        "x": 0,
        "y": 0
      },
      {
        "id": "receiver",
        "label": "Receiving browser",
        "tech": "JavaScript · Blob APIs",
        "category": "PEER",
        "role": "Receiving browser",
        "detail": "Reassembles incoming chunks locally into the downloaded file.",
        "inputs": [
          "SDP / ICE",
          "Received file chunks"
        ],
        "outputs": [
          "Reassembled local file"
        ],
        "iconKey": "javascript",
        "color": "#3B9A7C",
        "x": 0,
        "y": 0
      }
    ],
    "edges": [
      {
        "from": "sender",
        "to": "signal",
        "label": "Offer / ICE",
        "protocol": "WebSocket",
        "payload": "Connection metadata only"
      },
      {
        "from": "receiver",
        "to": "signal",
        "label": "Answer / ICE",
        "protocol": "WebSocket",
        "payload": "Connection metadata only"
      },
      {
        "from": "sender",
        "to": "channel",
        "label": "Send 16 KB chunks",
        "protocol": "WebRTC",
        "payload": "File bytes: peer-to-peer"
      },
      {
        "from": "channel",
        "to": "receiver",
        "label": "Receive / reassemble",
        "protocol": "WebRTC",
        "payload": "File bytes: peer-to-peer"
      }
    ]
  }
};

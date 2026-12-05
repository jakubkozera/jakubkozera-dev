export interface BlogFaq {
  question: string;
  answer: string;
}

export interface BlogSection {
  heading: string;
  paragraphs?: string[];
  bullets?: string[];
  code?: {
    label?: string;
    content: string;
  };
  table?: {
    headers: string[];
    rows: string[][];
  };
}

export interface BlogPost {
  slug: string;
  title: string;
  metaTitle: string;
  description: string;
  publishedAt: string;
  readTime: string;
  tags: string[];
  excerpt: string;
  intro: string;
  sections: BlogSection[];
  faqs: BlogFaq[];
  cta: {
    heading: string;
    body: string;
  };
}

export const posts: BlogPost[] = [
  {
    slug: 'csharp-dev-kit-alternative-vs-code',
    title: 'Best Free C# Dev Kit Alternative for VS Code in 2026',
    metaTitle: 'Free C# Dev Kit Alternative for VS Code (2026) | Jakub Kozera',
    description:
      'Looking for a free C# Dev Kit alternative for VS Code? Compare C# Dev Tools vs C# Dev Kit: built-in Roslyn LSP, Solution Explorer, NuGet, Blazor, and Open VSX support.',
    publishedAt: '2026-12-05',
    readTime: '6 min read',
    tags: ['C#', 'VS Code', 'C# Dev Kit Alternative', '.NET'],
    excerpt:
      'Why .NET developers switch away from C# Dev Kit — and how C# Dev Tools delivers a full Visual Studio–style experience in VS Code, Cursor, and VSCodium for free.',
    intro:
      'C# Dev Tools is a free, standalone alternative to Microsoft’s C# Dev Kit for Visual Studio Code, Cursor, VSCodium, and Windsurf. It bundles a Roslyn-based C# Language Server, Solution Explorer, NuGet Package Manager, Test Explorer, Blazor & Razor support, EF Core migrations, and an MCP server for AI coding agents — with no Visual Studio subscription required.',
    sections: [
      {
        heading: 'Why .NET developers look for a C# Dev Kit alternative',
        paragraphs: [
          'Microsoft’s C# Dev Kit brought Solution Explorer and a Test Explorer to VS Code, but it comes with two major constraints that affect everyday teams:',
        ],
        bullets: [
          'Commercial licensing: C# Dev Kit is licensed under Visual Studio terms, so organizations above the Community threshold need paid Visual Studio licenses.',
          'Editor lock-in: C# Dev Kit and its proprietary pieces are restricted to official Microsoft VS Code builds and do not run in Cursor, VSCodium, or Windsurf.',
          'Missing everyday IDE workflows: Visual NuGet management with private feed credentials, EF Core migration dialogs, Razor/Blazor analyzers, and AI agent MCP tools still require extra plugins or CLI commands.',
        ],
      },
      {
        heading: 'C# Dev Tools vs. Microsoft C# Dev Kit',
        paragraphs: [
          'Here is a direct, feature-by-feature comparison between C# Dev Tools and Microsoft’s C# Dev Kit:',
        ],
        table: {
          headers: ['Feature', 'C# Dev Tools', 'Microsoft C# Dev Kit'],
          rows: [
            ['Price & commercial use', '100% free (no VS license needed)', 'Requires Visual Studio license for commercial teams'],
            ['VS Code Marketplace', 'Yes', 'Yes'],
            ['Cursor, VSCodium & Windsurf (Open VSX)', 'Yes (official Open VSX package)', 'Not supported'],
            ['Built-in Roslyn Language Server', 'Yes (IntelliSense, hovers, Roslynator & Meziantou analyzers)', 'Yes (via base C# extension)'],
            ['Solution Explorer (.sln & .slnx)', 'Yes (solution folders, drag-and-drop project references, templates)', 'Yes'],
            ['NuGet Package Manager UI', 'Yes (browse, install, update, private feed credentials)', 'Command-palette centric'],
            ['Test Explorer & Code Coverage', 'Yes (MSTest, xUnit, NUnit, Playwright, SpecFlow, coverage)', 'Yes'],
            ['Blazor & Razor support', 'Yes (component autocomplete, analyzers, quick fixes, formatting)', 'Yes'],
            ['EF Core Migrations UI', 'Yes (visual dialog + agent tool)', 'No built-in UI'],
            ['MCP Server for AI Agents', 'Yes (Claude Code, Cursor, Codex, GitHub Copilot)', 'No'],
          ],
        },
      },
      {
        heading: 'How to migrate from C# Dev Kit in 2 minutes',
        paragraphs: [
          'Switching takes less than two minutes and requires zero changes to your .sln, .slnx, .csproj, or .editorconfig files:',
        ],
        bullets: [
          'Step 1: Disable or uninstall C# Dev Kit (and optionally the Microsoft C# extension so only one Roslyn language server runs).',
          'Step 2: Install C# Dev Tools (JakubKozera.csharp-dev-tools) from the VS Code Marketplace or Open VSX Registry.',
          'Step 3: Open your .NET solution folder. Solution Explorer, Test Explorer, NuGet Manager, and the Roslyn LSP activate automatically.',
        ],
      },
    ],
    faqs: [
      {
        question: 'Is C# Dev Tools really free for commercial teams?',
        answer:
          'Yes. C# Dev Tools is 100% free for both individual and commercial development and does not require a Visual Studio Professional or Enterprise subscription.',
      },
      {
        question: 'Do I still need the official Microsoft C# extension installed?',
        answer:
          'No. C# Dev Tools includes its own Roslyn-based C# Language Server covering IntelliSense, rich hovers, analyzers, refactorings, code cleanup, CodeLens, inlay hints, and Blazor/Razor support.',
      },
      {
        question: 'Does it support .slnx and multi-project enterprise solutions?',
        answer:
          'Yes. Both classic .sln and modern .slnx solution formats, solution folders, multi-root workspaces, and private NuGet feeds are supported.',
      },
    ],
    cta: {
      heading: 'Try C# Dev Tools in VS Code or Cursor',
      body: 'Install the extension for free from the VS Code Marketplace or Open VSX and get a full .NET workflow in seconds.',
    },
  },
  {
    slug: 'csharp-dotnet-in-cursor-vscodium-windsurf',
    title: 'How to Use C# and .NET in Cursor, VSCodium, and Windsurf',
    metaTitle: 'C# & .NET in Cursor, VSCodium & Windsurf Setup Guide (2026) | Jakub Kozera',
    description:
      'C# Dev Kit does not work in Cursor, VSCodium, or Windsurf. Learn how to set up full C# & .NET support with Roslyn LSP, Solution Explorer, NuGet, and MCP via Open VSX.',
    publishedAt: '2026-12-05',
    readTime: '5 min read',
    tags: ['Cursor', 'VSCodium', 'Windsurf', 'C#', 'Open VSX'],
    excerpt:
      'Step-by-step guide to running full C# and .NET development in Cursor, VSCodium, and Windsurf without fighting Microsoft C# Dev Kit licensing blocks.',
    intro:
      'If you switched to Cursor, VSCodium, or Windsurf for AI-assisted coding or an open-source editor, you quickly discover that Microsoft’s C# Dev Kit refuses to run outside official Microsoft VS Code. The cleanest solution is installing C# Dev Tools from Open VSX, which provides a complete Roslyn LSP, Solution Explorer, NuGet Manager, Test Explorer, Blazor support, and an MCP server built for AI editors.',
    sections: [
      {
        heading: 'Why C# Dev Kit fails in Cursor, VSCodium, and Windsurf',
        paragraphs: [
          'Microsoft’s C# Dev Kit and its proprietary debugger components are licensed strictly for Microsoft products (Visual Studio and official Microsoft VS Code). Side-loading VSIX files breaks updates and violates the license.',
          'Because Cursor, VSCodium, and Windsurf pull extensions from the Open VSX Registry, you need a C# extension that is natively published on Open VSX and bundles its own Roslyn language server.',
        ],
      },
      {
        heading: 'Complete C# setup in Cursor, VSCodium, or Windsurf',
        paragraphs: [
          'Follow these three steps to get full C# and .NET IDE tooling:',
        ],
        bullets: [
          '1. Verify your .NET SDK is installed by running dotnet --version in the terminal.',
          '2. Open Extensions (Ctrl+Shift+X / Cmd+Shift+X), search for "C# Dev Tools" by JakubKozera (published on Open VSX as JakubKozera/csharp-dev-tools), and click Install.',
          '3. Open your .sln or .slnx workspace. Click the C# Dev Tools icon in the Activity Bar to explore projects, manage NuGet packages, and run tests.',
        ],
        code: {
          label: 'Verify .NET SDK',
          content: 'dotnet --version\ndotnet --list-sdks',
        },
      },
      {
        heading: 'Bonus for Cursor users: connect the built-in C# MCP Server',
        paragraphs: [
          'AI editors write dramatically better C# when they can query Roslyn instead of guessing types or running slow full builds after every edit.',
          'C# Dev Tools runs a workspace-aware MCP server that exposes live compiler & analyzer diagnostics, Roslyn symbol usages (including Razor files), code cleanup, formatting, dotnet build/test execution, EF Core migrations, and interactive runner debugging straight to Cursor and Claude Code.',
        ],
      },
    ],
    faqs: [
      {
        question: 'Does C# Dev Tools work in Cursor on macOS, Linux, and Windows?',
        answer:
          'Yes. C# Dev Tools supports Windows, macOS (Apple Silicon & Intel), and Linux across VS Code, Cursor, VSCodium, Windsurf, and Gitpod.',
      },
      {
        question: 'Are Blazor and Razor files supported in Cursor and VSCodium?',
        answer:
          'Yes. C# Dev Tools provides Razor/Blazor component and parameter autocomplete, semantic highlighting, analyzers, quick fixes, cross-file rename, and formatting.',
      },
      {
        question: 'What if I work behind a corporate firewall or air-gapped network?',
        answer:
          'C# Dev Tools includes an offline installation workflow so you can manually cache the language server bundle in restricted environments.',
      },
    ],
    cta: {
      heading: 'Get full C# & .NET support in Cursor, VSCodium, or Windsurf',
      body: 'Install C# Dev Tools directly from Open VSX and start coding with Roslyn LSP, Solution Explorer, and MCP tools.',
    },
  },
  {
    slug: 'csharp-mcp-server-claude-code-cursor',
    title: 'Give Claude Code, Cursor & Codex Real Roslyn C# Tools via MCP',
    metaTitle: 'C# MCP Server for Claude Code, Cursor & Codex (Roslyn) | Jakub Kozera',
    description:
      'Connect Claude Code, Cursor, Codex, and GitHub Copilot to live Roslyn diagnostics, symbol usages, .NET test runner, EF Core migrations, and debugger via C# Dev Tools MCP server.',
    publishedAt: '2026-12-05',
    readTime: '5 min read',
    tags: ['MCP', 'Claude Code', 'Cursor', 'Roslyn', 'AI Agents', 'C#'],
    excerpt:
      'Stop letting AI coding agents grep your C# codebase blindly. Expose Roslyn diagnostics, exact usages, builds, unit tests, and debugging over Model Context Protocol.',
    intro:
      'When AI agents like Claude Code, Cursor, or Codex edit a C# solution using only text search and terminal commands, they waste time running full dotnet builds and miss symbol references across partial classes and Razor files. C# Dev Tools includes a built-in Model Context Protocol (MCP) server that gives AI agents direct access to your live Roslyn workspace.',
    sections: [
      {
        heading: 'What tools does the C# Dev Tools MCP Server expose?',
        paragraphs: [
          'Every VS Code / Cursor window running C# Dev Tools can expose workspace-scoped MCP tools directly to your AI assistant:',
        ],
        table: {
          headers: ['MCP Tool', 'What the AI agent can do'],
          rows: [
            ['get_diagnostics', 'Fetch fresh Roslyn compiler & analyzer errors/warnings across the solution without a full build'],
            ['usages', 'Find exact Roslyn symbol references across .cs and .razor files (ignoring comments/strings)'],
            ['build_dotnet', 'Build a solution or project using your active configuration and NuGet credentials'],
            ['test_dotnet', 'Run targeted tests at project, namespace, class, or single-method scope'],
            ['cleanup & format_document', 'Apply Roslyn cleanup profiles and .editorconfig formatting'],
            ['add_ef_migration', 'Create Entity Framework Core migrations using your project settings'],
            ['Debug Runners (create/run/step/evaluate)', 'Reproduce bugs under the real .NET debugger with breakpoints and expression evaluation'],
          ],
        },
      },
      {
        heading: 'Why live Roslyn tools beat raw CLI loops',
        bullets: [
          'Faster feedback loops: get_diagnostics inspects open and unopened files in milliseconds instead of waiting for MSBuild.',
          'Exact refactoring safety: usages finds every real reference in C# and Razor without false positives from text grep.',
          'Real debugging: AI agents can scaffold a lightweight debug runner, set conditional breakpoints, inspect locals, and verify a fix against live runtime state.',
        ],
      },
      {
        heading: 'How to enable the C# MCP Server',
        paragraphs: [
          'Install C# Dev Tools in VS Code, Cursor, or VSCodium, then follow the AI Agents & MCP guide in the documentation to connect Claude Code, Codex, Cursor, or GitHub Copilot with workspace-level security controls.',
        ],
      },
    ],
    faqs: [
      {
        question: 'Does the C# MCP server work with GitHub Copilot as well as Claude Code and Cursor?',
        answer:
          'Yes. GitHub Copilot accesses C# Dev Tools agent tools directly inside VS Code, while external agents like Claude Code, Codex, and Cursor connect through the MCP server.',
      },
      {
        question: 'Can I control which MCP operations are allowed?',
        answer:
          'Yes. C# Dev Tools includes dedicated MCP security settings so you can control connections, sensitive operations, and the optional local HTTP endpoint.',
      },
    ],
    cta: {
      heading: 'Supercharge your AI coding workflow for C# and .NET',
      body: 'Install C# Dev Tools and read the AI Agents & MCP documentation to connect Claude Code, Cursor, or Codex in minutes.',
    },
  },
];

export function getPostBySlug(slug: string): BlogPost | undefined {
  return posts.find((p) => p.slug === slug);
}

"use strict";

/*
  Side-by-side tables for names that are easy to mix up.
  columns: the header names. rows: [name, source key, one cell for each other column]
*/
const comparisons = [
  {
    id: "admin-centers", title: "Which admin center?", skill: "objects",
    lead: "Look at the object in the question. The object tells you which admin center to open.",
    columns: ["Admin center", "Its main objects", "Open it when the question says"],
    rows: [
      ["Microsoft 365", "adminCenter", "Users, licenses, domains, organization settings, Copilot, agents", "assign a license, add a domain, approve an agent"],
      ["Exchange", "recipients", "Mailboxes, mail contacts, distribution groups", "shared mailbox, email list, company car booking"],
      ["SharePoint", "spRoles", "Sites, sharing, site administrators", "set site admins, manage site sharing"],
      ["Teams", "teamsManage", "Teams, channels, messaging and meeting policies", "edit sent messages, private channels, a team without an owner"],
      ["Microsoft Entra", "entra", "Identities, sign-in, Conditional Access, apps", "multifactor authentication, sign-in log, app registration"],
      ["Microsoft Purview portal", "purview", "Labels, DLP, retention, eDiscovery, insider risk", "sensitive data, keep for seven years, legal search"],
      ["Microsoft Defender portal", "xdr", "Alerts, incidents, threats", "attack, dangerous link, virus on a device"],
      ["Power Platform", "ppacInventory", "Environments, Copilot Studio agents, flows, apps", "health of Copilot Studio agents, capacity"]
    ]
  },
  {
    id: "groups", title: "Groups and shared mailboxes", skill: "objects",
    lead: "Ask what the group is for: access, email, or working together.",
    columns: ["Object", "Gives access?", "Receives email?", "Choose it when"],
    rows: [
      ["Security group", "groups", "Yes", "No", "people need access and nothing else"],
      ["Mail-enabled security group", "recipients", "Yes", "Yes", "the same people need access and group email"],
      ["Distribution group", "distribution", "No", "Yes, a copy for each member", "you send news to a list of people"],
      ["Dynamic distribution group", "dynamicDistribution", "No", "Yes", "a rule should decide who gets the email"],
      ["Microsoft 365 group", "groups", "Yes", "Yes", "a team needs email, files, and a calendar together"],
      ["Shared mailbox", "sharedMailbox", "No", "Yes, one mailbox", "several people read and answer the same mail"]
    ]
  },
  {
    id: "security", title: "Identity tools and logs", skill: "security",
    lead: "First decide whether you want to control something or look something up.",
    columns: ["Tool", "Question that it answers", "Don't confuse it with"],
    rows: [
      ["Conditional Access", "ca", "What must be true before this person gets in?", "PIM, which is about powerful roles"],
      ["Privileged Identity Management", "pim", "Who may use a powerful role, when, and for how long?", "Conditional Access, which is about every sign-in"],
      ["Sign-in logs", "signIns", "Who tried to get in, and what happened?", "Audit logs, which show changes"],
      ["Audit logs in Microsoft Entra", "auditLogs", "Who changed a user, a group, or an app?", "Sign-in logs, which show attempts to get in"],
      ["What If tool", "whatIf", "Which policies would apply to this sign-in?", "Sign-in logs, which show the past"],
      ["Risky sign-ins report", "idProtection", "Which sign-ins look like an attack?", "Failed sign-ins, which can be normal mistakes"],
      ["Identity Secure Score", "idScore", "How good are our identity settings?", "Compliance score, which is about regulations"]
    ]
  },
  {
    id: "defender", title: "Microsoft Defender products", skill: "principles",
    lead: "The name of the product tells you what it protects.",
    columns: ["Product", "Protects", "Example"],
    rows: [
      ["Defender for Office 365", "mdo", "Email and collaboration", "a false link or a dangerous attachment"],
      ["Defender for Endpoint", "endpoint", "Devices", "a virus on a laptop"],
      ["Defender for Identity", "identityDefender", "Identities, including on-premises Active Directory", "a stolen account that moves through the network"],
      ["Defender for Cloud Apps", "cloudApps", "Cloud apps", "an unapproved web app that staff use"],
      ["Defender XDR", "xdr", "All of these together", "one incident with related alerts from several products"]
    ]
  },
  {
    id: "purview", title: "Microsoft Purview tools", skill: "purview",
    lead: "Find the verb in the question. Block, keep, find, measure, and investigate point to different tools.",
    columns: ["Tool", "Verb", "What it looks at", "Example"],
    rows: [
      ["Information Protection", "infoProtection", "Classify and protect", "How sensitive the content is", "a Confidential label with encryption"],
      ["Data Loss Prevention", "dlp", "Block or warn", "Sensitive data that people share", "card numbers in an email"],
      ["Data Lifecycle Management", "dlm", "Keep or delete", "The age of content", "keep email for seven years"],
      ["Insider Risk Management", "irm", "Detect risky actions", "What a person does over time", "many downloads before leaving"],
      ["Communication Compliance", "commCompliance", "Check messages", "Words in messages", "a threat in Teams"],
      ["eDiscovery", "ediscovery", "Search, hold, export", "Content for an investigation", "all emails about Project Falcon"],
      ["Audit", "audit", "Record actions", "What users and admins did", "who deleted the file"],
      ["Compliance Manager", "complianceManager", "Measure", "How well you meet a regulation", "a score and improvement actions"],
      ["DSPM for AI", "dspmAi", "Give an overview of AI use", "AI activity and oversharing", "sensitive data in prompts"]
    ]
  },
  {
    id: "labels", title: "Sensitivity, retention and DLP", skill: "purview",
    lead: "Ask: who can open it, how long is it kept, or can it be shared?",
    columns: ["Name", "Decides", "Works on", "Stays when the file leaves Microsoft 365?"],
    rows: [
      ["Sensitivity label", "labels", "How sensitive it is, and who can open it", "One item, or a container such as a team", "Yes"],
      ["Retention label", "retention", "How long to keep it", "One item", "No"],
      ["Retention policy", "retention", "How long to keep it", "A location, such as all mailboxes", "No"],
      ["DLP policy", "dlp", "Whether an action is allowed", "Actions with sensitive data", "It is a rule, not a mark on the file"]
    ]
  },
  {
    id: "explorers", title: "Data explorer, activity explorer, and audit", skill: "risks",
    lead: "What and where mean data. Who and when mean activity.",
    columns: ["Tool", "Question that it answers", "Example"],
    rows: [
      ["Data explorer", "dataExplorer", "Which items are sensitive, and where are they?", "files with passport numbers"],
      ["Activity explorer", "activityExplorer", "What did people do with labeled content in the last 30 days?", "who removed a label"],
      ["Audit log", "audit", "What did users and admins do across Microsoft 365?", "who deleted a file or changed a setting"],
      ["Content search in eDiscovery", "ediscovery", "Which emails and files contain these words?", "all items about Project Falcon"]
    ]
  },
  {
    id: "oversharing", title: "SharePoint tools against oversharing", skill: "sharing",
    lead: "Find first. Then ask the owner, hide the content, or block access.",
    columns: ["Tool", "Job", "Can people with a link still open the site?"],
    rows: [
      ["Data access governance report", "dag", "Finds sites that are shared too widely", "Yes. It is only a report."],
      ["Site access review", "siteReview", "Asks the owner to check the access", "Yes, until the owner changes it."],
      ["Restricted Content Discovery", "rcd", "Hides content from Copilot and company-wide search", "Yes"],
      ["Restricted access control", "rac", "Lets only chosen groups open the site", "No, unless they are in the group"],
      ["Inactive site policy", "siteLifecycle", "Finds sites that nobody uses", "Yes. It is about use, not access."]
    ]
  },
  {
    id: "copilot-options", title: "Copilot Chat, license, and pay-as-you-go", skill: "features",
    lead: "Ask which data the person needs and how often.",
    columns: ["Option", "Work data", "How you pay", "Fits"],
    rows: [
      ["Copilot Chat", "copilotOverview", "Only what the user adds or has open", "Included with eligible plans", "questions about public information"],
      ["Copilot license", "copilotOverview", "Yes, through Microsoft Graph", "A fixed price for each user", "people who use Copilot every day"],
      ["Pay-as-you-go", "payg", "Yes, through agents that you allow", "For use, to an Azure subscription", "many people who ask an agent now and then"]
    ]
  },
  {
    id: "helpers", title: "Chat, Researcher, Analyst, or your own agent", skill: "features",
    lead: "Ask what goes in and what should come out.",
    columns: ["Helper", "Goes in", "Comes out", "Example"],
    rows: [
      ["Standard Copilot chat", "researcher", "A short request", "A quick answer", "shorten this email"],
      ["Researcher", "researcher", "A complex question, web and work content", "A report with sources", "compare three markets"],
      ["Analyst", "analyst", "Data files, such as Excel or CSV", "Statistics, trends, charts", "find the unusual month in sales"],
      ["Custom agent", "agentsOverview", "Chosen knowledge and fixed instructions", "The same kind of answer each time", "questions about vacation rules"]
    ]
  },
  {
    id: "builders", title: "Agent Builder or Copilot Studio", skill: "agents",
    lead: "Outside users, other systems, or a workflow point to Copilot Studio.",
    columns: ["Need", "Agent Builder", "Copilot Studio"],
    rows: [
      ["Answer from SharePoint files", "agentCompare", "Yes", "Yes"],
      ["Build it by describing it", "agentBuilder", "Yes", "Yes"],
      ["Actions in another company's system", "agentCompare", "No", "Yes"],
      ["Customers on a website", "agentCompare", "No", "Yes"],
      ["Workflow with approvals", "agentCompare", "No", "Yes"]
    ]
  },
  {
    id: "reports", title: "Reports about Copilot and agents", skill: "copilot",
    lead: "Ask who needs the answer, and whether it is before or after the rollout.",
    columns: ["Report", "Where", "Question that it answers"],
    rows: [
      ["Copilot readiness report", "readiness", "Microsoft 365 admin center", "Who can get Copilot?"],
      ["Copilot usage report", "usageReport", "Microsoft 365 admin center", "Who uses Copilot, and in which apps?"],
      ["Copilot Dashboard", "copilotAnalytics", "Viva Insights", "How does Copilot affect the way we work?"],
      ["Cost Management", "viewCost", "Microsoft 365 admin center", "How much does pay-as-you-go cost?"],
      ["Monitor", "ppacMonitor", "Power Platform admin center", "Do our Copilot Studio agents finish their sessions successfully?"]
    ]
  },
  {
    id: "names", title: "Names that have changed", skill: "features",
    lead: "You may see both old and new terms when you move between the October 2026 outline, older training and current Microsoft guidance.",
    columns: ["Exam or older term", "Current guidance", "What to remember"],
    rows: [
      ["Microsoft 365 Copilot", "requirements", "Microsoft Copilot", "The licensed Copilot that can use work data"],
      ["DSPM for AI", "dspm", "DSPM for AI (classic), replaced by DSPM", "The same tasks in one larger solution"],
      ["Content search", "ediscovery", "Part of eDiscovery", "The old separate tool is retired"],
      ["Content explorer (older courses)", "dataExplorer", "Data explorer", "The outline already says Data Explorer"],
      ["Assume breach (older courses)", "zeroTrust", "Assume compromise", "The same Zero Trust principle"],
      ["Scheduled prompts", "schedule", "Scheduled tasks", "A prompt that runs at a set time"]
    ]
  }
];

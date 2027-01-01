"use strict";

/*
  Review today cards. IDs are saved in learners' browsers: never rename or reuse one.
  Day one:    prediction, why (the answer), instead (what would change it)
  A later day: transfer (a new situation), check (the answer), changed (what would change it)
  source is a key from sources.js.
*/
const reviewCards = [
  {
    id: "c-tenant", skill: "objects", title: "Domains and release preferences", source: "adminCenter", also: ["addDomain", "release"],
    prediction: "IT wants to test new Microsoft 365 features with a pilot before everyone sees them. Should IT buy a new domain?",
    why: "No. Use Targeted release for selected users in the organization profile. A domain is part of a sign-in or email address.",
    instead: "Choose Standard release if nobody needs an early look.",
    transfer: "The company buys a second brand and wants its domain in employee addresses. Would adding employees to the release pilot work?",
    check: "No. Add the domain to Microsoft 365 and verify ownership. Release preferences affect timing, not addresses.",
    changed: "To test a new feature with the brand team, select those users for Targeted release."
  },
  {
    id: "c-site", skill: "objects", title: "Which membership controls the content?", source: "spPermissions", also: ["spSites", "teamsChannels"],
    prediction: "A reader needs only the handbook on a communication site. How can you give read access without editing rights?",
    why: "Use the site's Visitors group with its default Read permission. Members ordinarily have editing rights.",
    instead: "To create a new site across the organization, use Active sites in the SharePoint admin center.",
    transfer: "A private channel's files are in SharePoint. Where should you add a new channel member who already belongs to the team?",
    check: "Add them to the private channel in Teams. That channel's own site follows channel membership.",
    changed: "A standard channel would already include the whole team."
  },
  {
    id: "c-trust", skill: "principles", title: "Zero Trust before and after access", source: "zeroTrust",
    prediction: "A visitor connects to the office network. Why shouldn't a system automatically trust the visitor's device?",
    why: "Verify explicitly. Network location alone isn't proof of identity or device health.",
    instead: "Once verified, give only the access needed for the visit. That's least privilege.",
    transfer: "A design limits how far a problem can spread from a compromised office device. Which principle explains the design?",
    check: "Assume compromise, also called assume breach. Plan to contain damage even if an attacker gets inside.",
    changed: "Checking the visitor's identity before entry illustrates explicit verification instead."
  },
  {
    id: "c-scores", skill: "security", title: "Settings versus outcomes", source: "idScore", also: ["complianceManager"],
    prediction: "A directory's Identity Secure Score improves. Does this prove fewer people tried to sign in from risky locations?",
    why: "No. The score reflects identity configuration against Microsoft's recommendations, not a count of risky events.",
    instead: "Use risk reports for suspicious activity.",
    transfer: "An organization needs to track work against a privacy regulation. Is the identity percentage enough?",
    check: "No. Use a Compliance Manager assessment and track improvement actions and their compliance score.",
    changed: "For guidance on hardening identity settings, return to Identity Secure Score."
  },
  {
    id: "c-classify", skill: "purview", title: "Pattern or examples?", source: "classifiers",
    prediction: "Employee IDs always use two letters followed by six digits beside the word Employee. How could Purview recognize them?",
    why: "A custom sensitive information type can describe the pattern and its supporting text.",
    instead: "For a category of documents with no fixed pattern, consider a trainable classifier.",
    transfer: "A charity has hundreds of differently written grant proposals. There is no common template or reference number. What can learn the category?",
    check: "Train a classifier with examples. It learns the kind of document rather than one pattern.",
    changed: "If all proposals used a common form, document fingerprinting could recognize the template."
  },
  {
    id: "c-ground", skill: "data", title: "Work context, web search and training", source: "privacy", also: ["webSearch"],
    prediction: "Copilot uses a meeting invitation in its answer. Did it have to train a model on the calendar?",
    why: "No. It can retrieve permitted work context through Microsoft Graph at request time. This is called grounding.",
    instead: "Public facts can come from a separate Bing search when allowed.",
    transfer: "A user asks about a new public announcement and an internal memo. An admin disables web search. Which source can still provide current context?",
    check: "The permitted memo can still provide work context. The web control removes live public lookup, not Graph access.",
    changed: "Turning web search on would permit generated queries to Bing, not upload the whole memo."
  },
  {
    id: "c-responsible", skill: "data", title: "Fairness, transparency and accountability", source: "responsibleAi",
    prediction: "Two equally qualified suppliers get different rankings because of the owners' ages. What should a reviewer investigate?",
    why: "Fairness: comparable cases should not be treated differently for irrelevant reasons.",
    instead: "Explaining the ranking to both suppliers is transparency, but that alone doesn't correct unfair treatment.",
    transfer: "A team can explain an AI ranking, but nobody has authority to overturn a poor recommendation. Which principle needs attention?",
    check: "Accountability. Put a responsible person in control of the final decision.",
    changed: "If a decision owner was already in place but could not explain the ranking, address transparency."
  },
  {
    id: "c-alert", skill: "risks", title: "Investigate a DLP match", source: "dlpAlerts",
    prediction: "A DLP alert covers three actions on files. How do you inspect the conditions behind just one?",
    why: "Open DLP Alerts and examine that event's details. The overview summarizes the entire alert.",
    instead: "For the whole alert, first read the overview to identify the user and activity.",
    transfer: "A reviewer finds that supposed bank numbers were harmless stock codes. What should the reviewer record?",
    check: "Record a false positive after verifying the event. A pattern match isn't proof of a disclosure.",
    changed: "If real bank details matched, record a true match and follow the response process."
  },
  {
    id: "c-billing", skill: "copilot", title: "Connect a service and monitor costs", source: "paygSetup", also: ["viewCost"],
    prediction: "A group is on an Azure-backed billing policy but the administrator hasn't selected a service. Is metered Copilot Chat agent setup complete?",
    why: "No. Connect the billing policy to the intended service after defining the group and billing resources.",
    instead: "A budget monitors spending. It doesn't make the connection.",
    transfer: "A SharePoint agent pilot exceeds its configured notification threshold. Where can you check the charge, and has usage automatically stopped?",
    check: "Check Billing, Cost Management in the Microsoft 365 admin center. This pay-as-you-go budget warns rather than stopping usage.",
    changed: "Disconnect the policy from the service to end that metered route; changes can take time."
  },
  {
    id: "c-operations", skill: "agents", title: "Agent inventory versus operational health", source: "ppacMonitor", also: ["agentRegistry", "agentActions"],
    prediction: "The service desk wants to know if Copilot Studio sessions are succeeding. Is a list of installed agents enough?",
    why: "No. Look at session success in Monitor for Copilot Studio in the Power Platform admin center.",
    instead: "Use the Microsoft 365 agent registry for ownership and availability.",
    transfer: "An agent handles sessions well, but the only owner of this shared Agent Builder agent has left. How can an admin keep it maintained?",
    check: "Find it in the Microsoft 365 admin center's registry and assign a new owner.",
    changed: "If the agent were unsafe, block it pending review rather than simply transferring ownership."
  },
  /* Core objects */
  {
    id: "c-service-plan", skill: "objects", title: "One license, many services", source: "assign", also: ["groupLicense"],
    prediction: "A nurse has a Microsoft 365 license but shouldn't use Teams. Must you take away the whole license? Say what you would do.",
    why: "No. A license contains several apps and services, and you can turn one of them off. She keeps the rest, such as email.",
    instead: "If she needed none of the services, you would unassign the license. Then another person could use it.",
    transfer: "Two hundred people in a security group need the same product. Forty more will join next month. Where do you assign the license, and what happens when someone leaves the group?",
    check: "Assign it to the group. New members get the license, and people who leave the group lose the one that came from it.",
    changed: "If the group contained other groups, only the people directly in the first group would get the license. You would assign it to the inner groups too."
  },
  {
    id: "c-group-type", skill: "objects", title: "Access, email, or working together?", source: "groups",
    prediction: "Name the type of group for each job: give 30 people access to a site, send news to 500 people, and give a project team shared email, files, and a calendar.",
    why: "A security group gives access. A distribution group sends email. A Microsoft 365 group is for working together, and it is also behind each team in Teams.",
    instead: "If one group must both give access and receive email, but needs no workspace, use a mail-enabled security group.",
    transfer: "Three people answer mail sent to jobs@contoso.com. With a distribution group, two of them replied to the same person. What should replace the group, and why?",
    check: "A shared mailbox. All three open the same mailbox, so they can see which messages have an answer. A distribution group gives each person a separate copy.",
    changed: "If the people only had to read company news and never reply, a distribution group would be right."
  },
  /* Security principles */
  {
    id: "c-prove-allow", skill: "principles", title: "Who are you, and what may you do?", source: "authn", also: ["zeroTrust","mfa"],
    prediction: "A user signs in with a password and a phone, but a site shows an access denied message. Is this a problem with authentication or authorization?",
    why: "Authorization. The sign-in worked, so authentication is finished. The user doesn't have permission for that site.",
    instead: "If the phone approval had failed, the user would have stopped at authentication and never reached the site.",
    transfer: "A company gives every IT worker the Global Administrator role to save time. All of them use multifactor authentication. Which part is strong, which part is weak, and which Zero Trust principle helps?",
    check: "Authentication is strong. Authorization is weak, because the role allows too much. Use least privilege: give each person the smallest role for the job.",
    changed: "If the roles were small but people signed in with only a password, you would improve authentication instead."
  },
  {
    id: "c-defender-part", skill: "principles", title: "Which part of Defender protects this?", source: "xdr",
    prediction: "Match each problem with a Defender product: a dangerous link in email, a virus on a laptop, and an unapproved cloud app.",
    why: "Defender for Office 365 protects email and links. Defender for Endpoint protects devices. Defender for Cloud Apps covers cloud apps.",
    instead: "If the attack used a stolen account from the on-premises Active Directory, Defender for Identity would be the best match.",
    transfer: "An attacker sends a bad email, takes over a laptop, and then steals an account. Three products create alerts. How does a security team avoid working on three separate stories?",
    check: "Microsoft Defender XDR connects the related alerts in one incident. The team sees the full attack from the email to the account.",
    changed: "If there were only one alert with no connection to anything else, the team could work on that alert by itself."
  },
  /* Security features */
  {
    id: "c-access-rule", skill: "security", title: "If this, then that", source: "ca",
    prediction: "Users outside the office must use multifactor authentication. Users in the office don't need it. Which feature can make this difference?",
    why: "Conditional Access. A policy checks a condition, here the location, and then requires an action, here multifactor authentication.",
    instead: "If a small company only wants basic protection for everyone and no special rules, security defaults are simpler.",
    transfer: "A bank wants to block sign-ins from devices that don't meet its rules. An employee with the right password and phone tries on an old personal laptop. What happens, and which signal decides?",
    check: "A Conditional Access policy can block the sign-in or require a compliant device. The device is the signal. The correct password doesn't help.",
    changed: "If you wanted to see the effect first and block nobody, you would set the policy to report-only."
  },
  {
    id: "c-which-log", skill: "security", title: "Past sign-in, past change, or future test?", source: "signIns", also: ["auditLogs","whatIf","idProtection"],
    prediction: "You have three questions. Why did Leo fail to sign in today? Who added Leo to a group? What will happen if Leo signs in from France? Name a tool for each.",
    why: "Use the sign-in logs for the failed sign-in, the audit logs for the change, and the What If tool for the test.",
    instead: "If you wanted to know whether Leo's sign-in looked like an attack, you would open the risky sign-ins report in ID Protection.",
    transfer: "A user can suddenly open an app that she couldn't open yesterday. She has no sign-in problem. Which log can explain it, and what would you look for?",
    check: "The audit logs. Look for a change to a group, an app assignment, or a role. The sign-in logs would only show that she signed in.",
    changed: "If she couldn't sign in to the app at all, the sign-in logs would show the error and the policies."
  },
  {
    id: "c-temporary-admin", skill: "security", title: "Admin only when needed", source: "pim",
    prediction: "An admin needs a powerful role for one hour a month. What is wrong with giving her the role permanently? What is better?",
    why: "If someone steals her account, the attacker has the role at any time. With Privileged Identity Management, she turns the role on only when she needs it, and it ends after a set time.",
    instead: "If the role should need a second person's agreement, PIM can also require approval before it starts.",
    transfer: "An auditor asks why a powerful role was used on Sunday. The company uses PIM with a required reason. What information can the company show?",
    check: "PIM can show who turned the role on, when, and the reason that the person gave. It also has an audit history.",
    changed: "If the question were about normal users who sign in from a new country, you would use Conditional Access and the sign-in logs, not PIM."
  },
  {
    id: "c-app-two-pages", skill: "security", title: "Define an app or manage its use?", source: "appObjects",
    prediction: "Your company builds an app and also buys one from another company. Which page in Microsoft Entra do you use to define your own app? Which page shows who can use the bought app?",
    why: "Use App registrations for the app that you build. Use Enterprise applications to manage how an app is used in your tenant.",
    instead: "Your own app also appears in Enterprise applications after you register it, because it is used in your tenant too.",
    transfer: "A user agreed to give an outside app access to her calendar. You want to see the permissions that the app has in your tenant. Which page do you open?",
    check: "Enterprise applications. It shows the app as it exists in your tenant, with its permissions and users.",
    changed: "If you had to create a new secret for an app that your developers wrote, you would open App registrations."
  },
  /* Purview */
  {
    id: "c-label-stays", skill: "purview", title: "Protection that travels", source: "labels",
    prediction: "A file is safe in a private SharePoint library. Someone downloads it and gives it to a friend. Does the library permission still protect the copy? What would?",
    why: "No. The permission belongs to the library. A sensitivity label with encryption stays in the file and limits who can open it.",
    instead: "If the label had no encryption, people would see how sensitive the file is, but the label wouldn't stop them from opening it.",
    transfer: "A manager applies a retention label to a secret plan. She thinks that nobody outside the company can read it now. Is she right?",
    check: "No. A retention label decides how long to keep the file. She needs a sensitivity label with encryption to limit who can read it.",
    changed: "If her goal were to keep the plan for ten years, the retention label would be right."
  },
  {
    id: "c-keep-delete", skill: "purview", title: "A place or a single item?", source: "retention",
    prediction: "All mail must be kept for three years. One type of contract must be kept for ten years. Do you need one rule or two? Which kinds?",
    why: "Two. Use a retention policy for all mailboxes and a retention label for the contracts. When both apply, the item is kept for the longer time.",
    instead: "If every item in the location needed the same time, one retention policy would be enough.",
    transfer: "One retention policy deletes files after two years. Another keeps the same files for five years. What happens to a file that is three years old?",
    check: "It is kept. Keeping wins over deleting, and the longest time wins. The file stays until five years have passed.",
    changed: "If the file were also part of a legal case with an eDiscovery hold, it would stay until someone releases the hold."
  },
  {
    id: "c-purview-tool", skill: "purview", title: "Stop, keep, or measure?", source: "purview", also: ["dlp","dlm","complianceManager","dspmAi"],
    prediction: "Three managers ask for help. One wants to stop card numbers from leaving the company. One wants to delete old files. One wants a score against a regulation. Name a Purview tool for each.",
    why: "Data Loss Prevention stops the sharing. Data Lifecycle Management keeps and deletes. Compliance Manager gives the score and the actions.",
    instead: "If the first manager wanted to protect a file wherever it goes, you would use a sensitivity label from Information Protection.",
    transfer: "The company starts to use Copilot. The security team asks: Which people put sensitive data in prompts, and which sites are shared too widely? Which Purview solution gives this overview?",
    check: "DSPM for AI, which is now part of the newer Data Security Posture Management. It shows AI activity and includes data risk assessments.",
    changed: "If the team already knew the problem and wanted to block it, the next tool would be a DLP policy for Copilot."
  },
  /* Copilot data */
  {
    id: "c-user-permissions", skill: "data", title: "Copilot sees what the user sees", source: "privacy",
    prediction: "Two people ask Copilot the same question about a project. One gets a detailed answer, and the other gets very little. Is Copilot broken?",
    why: "No. Copilot uses only the content that each person has permission to view. The two people probably have access to different files.",
    instead: "If both people had access to the same files, you would look for another reason, such as a difference in their prompts.",
    transfer: "After Copilot is turned on, a trainee sees a salary file in an answer. Nobody shared it with her on purpose. Did Copilot break the permissions? What should you check?",
    check: "Copilot didn't break them. The trainee already had access, perhaps because the site is shared with everyone. Check the site's sharing and fix it.",
    changed: "If the file were on a site that she can't open, Copilot wouldn't use it for her."
  },
  {
    id: "c-copilot-label", skill: "data", title: "A label can stop Copilot too", source: "copilotProtection", also: ["dlpCopilot","rcd"],
    prediction: "A user can open an encrypted file, but the label doesn't let her copy from it. Will Copilot summarize the file for her?",
    why: "No. For encrypted content, Copilot needs both the right to view and the right to copy, which is called EXTRACT.",
    instead: "If the label had no encryption, normal permission to view the file would be enough.",
    transfer: "All staff may open files with the label Internal Only. The company doesn't want Copilot to use these files for anyone. The label has no encryption. What can you use?",
    check: "Use a DLP policy for the Copilot location. It can stop Copilot from using content with a chosen label, while people can still open the files.",
    changed: "If only one site were the problem and you needed time to check it, you could use Restricted Content Discovery for that site."
  },
  /* Risks */
  {
    id: "c-explorer", skill: "risks", title: "Where is it, or what happened to it?", source: "dataExplorer", also: ["activityExplorer","audit"],
    prediction: "You have two questions. Which files contain health data? Who changed the label on a file yesterday? Is it the same tool?",
    why: "No. Data explorer shows which items have sensitive data and where they are. Activity explorer shows what people did.",
    instead: "If you needed all actions by one admin across many services, you would search the audit log.",
    transfer: "A manager asks for proof that people really use the new Confidential label. Which explorer helps with the question: How many times was the label applied this month?",
    check: "Activity explorer. Applying a label is an action, and the tool shows actions from up to the last 30 days.",
    changed: "If she asked which files have the label now, you would use data explorer."
  },
  {
    id: "c-person-message", skill: "risks", title: "Actions or words?", source: "irm", also: ["commCompliance","dlp"],
    prediction: "One employee copies 900 files before leaving. Another writes threats in chat. Which Purview solution fits each case?",
    why: "Insider Risk Management looks at the actions of a person over time. Communication Compliance looks at the words in messages.",
    instead: "If the message contained customer card numbers, not threats, DLP could detect and block it.",
    transfer: "A reviewer opens an insider risk alert and sees a code in place of the user's name. She thinks that the system is broken. What do you tell her?",
    check: "It works as designed. Names are replaced by default to protect privacy. The reviewer can judge the activity first.",
    changed: "If the activity looks serious, she creates a case, and the investigation continues there."
  },
  {
    id: "c-search-case", skill: "risks", title: "Find the content for a legal question", source: "ediscovery", also: ["retention"],
    prediction: "Lawyers need every email and file that mentions a product name. Would you use the audit log or eDiscovery? Why?",
    why: "Use eDiscovery. It searches the content of mailboxes and sites and exports the results. The audit log shows actions, not the text of the email.",
    instead: "If the lawyers asked who opened a certain file, the audit log would be the right place.",
    transfer: "A user deletes emails that are important for a court case. The lawyers want to make sure that nothing can disappear while the case is open. Is a search enough?",
    check: "No. A search only finds content. Add an eDiscovery hold to keep the data until someone releases it.",
    changed: "If the company had to keep all email for seven years because of a law, a retention policy would be better than a hold."
  },
  /* Oversharing */
  {
    id: "c-hide-block", skill: "sharing", title: "Hard to find, or impossible to open?", source: "rcd", also: ["rac"],
    prediction: "Two features have similar names: Restricted Content Discovery and restricted access control. After you use each one, can a person with an old link still open the site?",
    why: "With Restricted Content Discovery, yes. It only keeps content out of Copilot and company-wide search. With restricted access control, only people in the chosen group can open the site.",
    instead: "If you want Copilot to ignore the site for a short time while you check permissions, use Restricted Content Discovery.",
    transfer: "You turn on restricted access control for a site and choose the group Deals. A new person joins Deals but still can't open the site. What might be missing?",
    check: "She also needs normal permission to the site. The group is an extra gate. It doesn't give access by itself.",
    changed: "If she had permission but wasn't in Deals, she would be blocked too. She needs both."
  },
  {
    id: "c-find-overshare", skill: "sharing", title: "Find it, ask the owner, then fix it", source: "dag", also: ["siteReview","siteLifecycle"],
    prediction: "Put these in a sensible order: block access to a site, find sites that are shared too widely, and ask the owners to check the access.",
    why: "Find the sites with data access governance reports. Ask the owners with a site access review. Then restrict the sites that need it.",
    instead: "If a site shows secret data to everyone right now, restrict it first and ask later.",
    transfer: "A report finds a site that is shared with the whole company. You want to close it, but it might be the lunch menu. How can you find out without opening the files yourself?",
    check: "Start a site access review from the report. The site owner knows the content and can decide.",
    changed: "If the problem were that nobody uses the site, an inactive site policy would be the better tool."
  },
  /* Features */
  {
    id: "c-license-meter", skill: "features", title: "Fixed price or pay for use?", source: "payg", also: ["paygSetup"],
    prediction: "Twenty analysts use Copilot all day. Four hundred shop workers ask one agent a question once a month. Would you pay for both groups in the same way?",
    why: "No. A license has a fixed price for each user and fits the analysts. Pay-as-you-go charges for use and fits the shop workers.",
    instead: "If the shop workers began to use Copilot every day in Word and Teams, a license could be the better choice.",
    transfer: "A manager sets a budget of $200 for pay-as-you-go and says that the cost can never be higher. Is she right?",
    check: "No. The budget sends messages, but it doesn't stop the usage. To stop it, disconnect the billing policy from the service.",
    changed: "If she only wanted to be told when the cost grows, the budget would do exactly that."
  },
  {
    id: "c-which-agent", skill: "features", title: "Quick answer, report, data, or repeated job?", source: "researcher", also: ["analyst","agentsOverview"],
    prediction: "Choose the best helper for each task: a two-line reply to an email, a market report with sources, and trends in a sales spreadsheet.",
    why: "Use standard Copilot chat for the reply, Researcher for the report, and Analyst for the spreadsheet.",
    instead: "If the same question came from new staff every week and the answer had to come from fixed files, a custom agent would fit.",
    transfer: "A colleague uses Researcher to fix one sentence. She says that it is too slow. What would you explain?",
    check: "Researcher takes more time on purpose, because it reads many sources. For a small task, standard Copilot chat is faster.",
    changed: "If she needed to compare ten documents and show where each fact came from, the extra time would be useful."
  },
  /* Copilot tasks */
  {
    id: "c-report-level", skill: "copilot", title: "Before, after, or for the leaders?", source: "copilotReports",
    prediction: "Which report would you open before you buy Copilot? Which one would you open two months after people get it?",
    why: "Use the readiness report before and the usage report after. Both are in the Microsoft 365 admin center.",
    instead: "If leaders asked how Copilot changes the way people work, the Copilot Dashboard in Viva Insights would say more.",
    transfer: "The usage report shows 100 enabled users and 40 active users. A manager wants to buy 50 more licenses. What does the report suggest first?",
    check: "Sixty people have a license but don't use it. Help them, or move their licenses to people who will use Copilot, before you buy more.",
    changed: "If 98 of the 100 users were active and others were waiting, buying more licenses would make sense."
  },
  {
    id: "c-prompt-owner", skill: "copilot", title: "Save, share, schedule, or publish?", source: "promptGallery", also: ["teamPrompts","schedule","orgPrompts"],
    prediction: "What is the difference between saving, sharing, and scheduling a Copilot prompt?",
    why: "Saving lets you find it again. Sharing gives it to a team. Scheduling makes Copilot run it at a set time.",
    instead: "If the whole organization should see a prompt as a suggestion, an admin can publish it as an organizational prompt.",
    transfer: "A sales team in Teams wants everyone to use the same good prompt. Nobody else in the company needs it. Do you ask an admin to publish it?",
    check: "No. A user can save the prompt and share it with the team from the Prompt Gallery.",
    changed: "If all 5,000 employees needed it, an AI Administrator could publish it in the Microsoft 365 admin center."
  },
  /* Agent tasks */
  {
    id: "c-build-tool", skill: "agents", title: "Agent Builder or Copilot Studio?", source: "agentCompare",
    prediction: "One agent answers questions from a few team files. Another works on a public website and creates orders in another system. Which tool fits each one?",
    why: "Agent Builder fits the first. Copilot Studio fits the second, because it needs outside users and an action in another system.",
    instead: "If the first agent later needs a workflow, you can copy it from Agent Builder to Copilot Studio.",
    transfer: "A manager says: We have 3,000 employees, so our agent must be made in Copilot Studio. The agent only reads company policy files. Is the reason correct?",
    check: "No. The number of users doesn't decide. Agent Builder can serve many people in one organization. Look at what the agent must do.",
    changed: "If the same agent had to be used by customers on a website, Copilot Studio would be the right choice."
  },
  {
    id: "c-approve-agent", skill: "agents", title: "Share, publish, block, or give to a new owner?", source: "agentRequests", also: ["agentActions","agentShare"],
    prediction: "A maker wants everyone in the company to find her agent in the store. Can she do this alone?",
    why: "No. She submits the agent, and an admin reviews it. The admin publishes or rejects it in the Microsoft 365 admin center.",
    instead: "If she only wants a few colleagues to use it, she can usually share it with them herself.",
    transfer: "The maker sends an update to an agent that is already in the store. The admin is on vacation and hasn't approved it. Can people still use the agent today?",
    check: "Yes. They keep using the earlier version until an admin approves the update.",
    changed: "If the agent were unsafe, an admin should block it, so that nobody can use any version."
  }
];

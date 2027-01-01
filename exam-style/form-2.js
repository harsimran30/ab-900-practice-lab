"use strict";

const form2 = [
  {
    id: "f2-roster", skill: "objects", type: "single", form: 2,
    stem: ["The Sales group contains eight direct users and one nested group of six other users. Only Sales has a group license assignment. None of the six are direct members. Enough licenses are available."],
    ask: "How many users receive a license through Sales?",
    options: [
      ["Fourteen","This would require directly adding the six or licensing the inner group too."],
      ["Nine","The nested group is not a ninth user consuming a seat."],
      ["Eight","The eight people directly in Sales receive the product."]
    ],
    key: [2],
    read: {
      clues: [["None of the six are direct members","Membership is only inherited one level for licensing."]],
      rule: "Count users directly in Sales, not groups or everyone inside them."
    },
    refs: ["groupLicense"]
  },
  {
    id: "f2-notify", skill: "objects", type: "single", form: 2,
    stem: ["Staff must maintain one list for email and access permissions on a resource. No shared workspace should be created."],
    ask: "Which Exchange group should they choose?",
    options: [
      ["Mail-enabled security group","It receives messages and can be granted resource permissions."],
      ["Dynamic distribution group","A filter selects recipients for mail, not for resource access."],
      ["Distribution group","Use it for broadcasts when no permission assignment is needed."]
    ],
    key: [0],
    read: {
      clues: [["one list for email and access permissions","The same membership must support both jobs."]],
      rule: "A mailing list alone cannot serve as a security principal."
    },
    refs: ["distribution","recipients"]
  },
  {
    id: "f2-folders", skill: "objects", type: "single", form: 2,
    stem: ["A SharePoint library inherits permissions from its site. A folder and all files in it inherit from the library. You grant Read on the site. No unique permissions exist."],
    ask: "Where does that grant apply?",
    options: [
      ["The site, library, folder and files","The grant flows through every level that inherits it."],
      ["The site and library only","This would require an exception at the folder rather than the stated inheritance."],
      ["The site only","This could happen if the library used separate permissions excluding the reader."]
    ],
    key: [0],
    read: {
      clues: [["No unique permissions exist","Each child uses its parent's permissions."]],
      rule: "Follow the chain until inheritance stops. Here it never stops."
    },
    refs: ["inherit"]
  },
  {
    id: "f2-counts", skill: "objects", type: "single", form: 2,
    stem: ["An administrator needs the number of owners and private channels for each team in one grid."],
    ask: "Which Teams admin center page fits?",
    options: [
      ["Messaging policies","These determine available chat features, not current ownership."],
      ["Teams policies","Use these to control who can create channels, not count them."],
      ["Manage teams","Its grid shows owner counts and channel counts by type."]
    ],
    key: [2],
    read: {
      clues: [["the number of owners and private channels for each team","The administrator wants existing team properties."]],
      rule: "Policy settings describe what is allowed, not how many objects exist."
    },
    refs: ["teamsManage","teamsPolicy"]
  },
  {
    id: "f2-direct", skill: "objects", type: "single", form: 2,
    stem: ["A user has a global default meeting policy, a group meeting policy and a directly assigned meeting policy. All are the same policy type."],
    ask: "Which takes precedence?",
    options: [
      ["The global default","It applies when no more specific assignment of this type applies."],
      ["The group policy","This could win if the user had no direct assignment."],
      ["The direct policy","An individual assignment takes priority over the group and default."]
    ],
    key: [2],
    read: {
      clues: [["a directly assigned meeting policy","There is an explicit assignment to the user."]],
      rule: "Compare the assignment routes before considering group rankings."
    },
    refs: ["precedence"]
  },
  {
    id: "f2-file", skill: "principles", type: "multi", form: 2,
    stem: ["Security is replacing codes that users can type into a fake website. It requires phishing-resistant authentication methods supported by Microsoft Entra."],
    ask: "Which two should it choose?",
    options: [
      ["Ordinary Authenticator push approvals","Push adds another check, but a basic approval is not the same as an Authenticator passkey."],
      ["FIDO2 security keys","These provide phishing-resistant sign-in without a code to type into a site."],
      ["SMS verification codes","A code adds verification but can still be disclosed to a fake site."],
      ["Windows Hello for Business","It is a recommended phishing-resistant sign-in method for work devices."]
    ],
    key: [1,3],
    read: {
      clues: [["phishing-resistant authentication methods","Not all second factors resist phishing equally."]],
      rule: "Choose methods Microsoft lists as phishing resistant, not just methods stronger than passwords."
    },
    refs: ["authMethods"]
  },
  {
    id: "f2-shadow", skill: "principles", type: "single", form: 2,
    stem: ["A company needs to discover unapproved software-as-a-service apps that employees use for storing files."],
    ask: "Which Defender product specializes in this?",
    options: [
      ["Defender for Cloud Apps","It discovers cloud services in use, including unapproved services called shadow IT."],
      ["Defender for Identity","It helps investigate identity attacks, not inventory the cloud services staff use."],
      ["Defender for Endpoint","It specializes in protecting devices from threats rather than assessing cloud apps."]
    ],
    key: [0],
    read: {
      clues: [["discover unapproved software-as-a-service apps","The target is cloud app usage outside the approved list."]],
      rule: "A device may access the app, but the question is about the cloud service."
    },
    refs: ["cloudApps","xdr"]
  },
  {
    id: "f2-hybrid", skill: "principles", type: "single", form: 2,
    stem: ["The security team investigates suspicious activity using signals from on-premises Active Directory."],
    ask: "Which Microsoft Defender component specializes in these identity signals?",
    options: [
      ["Defender for Cloud Apps","It helps monitor cloud applications rather than on-premises directory behavior."],
      ["Defender for Identity","It monitors directory activity to help detect compromised identities."],
      ["Defender for Office 365","It protects email and collaboration from malicious links and attachments."]
    ],
    key: [1],
    read: {
      clues: [["signals from on-premises Active Directory","The concern is a directory account, not an inbox."]],
      rule: "Choose the component for the source of the evidence."
    },
    refs: ["xdr","identityDefender"]
  },
  {
    id: "f2-reset", skill: "principles", type: "single", form: 2,
    stem: ["A registered employee forgot a password on a weekend. She wants to set a new password without help desk involvement."],
    ask: "Which Microsoft Entra feature is intended for this?",
    options: [
      ["Self-service password reset","After the required checks, she can choose a new password herself."],
      ["Single sign-on","This reduces repeated sign-ins across apps but does not reset forgotten passwords."],
      ["Multifactor authentication","This verifies identity with another factor. By itself it is not the password reset workflow."]
    ],
    key: [0],
    read: {
      clues: [["set a new password without help desk involvement","The user needs recovery rather than ordinary sign-in."]],
      rule: "A second factor can verify her during recovery without being the recovery service."
    },
    refs: ["sspr","mfa","sso"]
  },
  {
    id: "f2-risk", skill: "security", type: "single", form: 2,
    stem: ["An analyst wants a list containing only sign-in attempts with detected identity risks, including successful attempts."],
    ask: "Which Entra ID Protection report should the analyst select?",
    options: [
      ["Risky sign-ins","It groups detections by the sign-in they concern."],
      ["Risk detections","This lists individual signals. Several detections can refer to the same attempt."],
      ["Risky users","This organizes risk around accounts, which can have several sign-ins."]
    ],
    key: [0],
    read: {
      clues: [["only sign-in attempts with detected identity risks","A successful sign-in can still look suspicious."]],
      rule: "Choose the report with one sign-in as the focus, not the user or individual signal."
    },
    refs: ["idProtection","signIns"]
  },
  {
    id: "f2-score", skill: "security", type: "single", form: 2,
    stem: ["An organization decides not to implement one Identity Secure Score recommendation and marks it Risk accepted."],
    ask: "What happens to the points for that action?",
    options: [
      ["Half of its points are awarded.","Partial credit can reflect partial implementation. Acceptance alone is not implementation."],
      ["No points are awarded for it.","Risk acceptance records the choice without credit for the missing protection."],
      ["All its points are awarded.","Full credit requires meeting the recommendation, not accepting exposure."]
    ],
    key: [1],
    read: {
      clues: [["marks it Risk accepted","The team acknowledges a risk without reducing it."]],
      rule: "Recording a decision is not the same as implementing a control."
    },
    refs: ["idScore"]
  },
  {
    id: "f2-approve", skill: "security", type: "multi", form: 2,
    stem: ["An engineer is eligible for a role in PIM. A supervisor must agree before activation and know why access is needed."],
    ask: "Which two activation requirements meet these needs?",
    options: [
      ["Require justification","The engineer must explain the business reason for activating it."],
      ["Require approval","A reviewer must agree before the role can become active."],
      ["Require multifactor authentication","It verifies the engineer's identity rather than recording the reason."],
      ["Send an activation notification","This reports activity but does not require a prior decision."]
    ],
    key: [0,1],
    read: {
      clues: [["agree before activation and know why access is needed","One requirement concerns permission, the other documentation."]],
      rule: "An alert can inform a supervisor without asking for consent."
    },
    refs: ["pim"]
  },
  {
    id: "f2-changes", skill: "security", type: "single", form: 2,
    stem: ["Investigators need a single history of user and admin operations across Microsoft 365 services, including file operations rather than just identity changes."],
    ask: "Which tool should they choose?",
    options: [
      ["Microsoft Purview Audit","Its unified log covers audited activity across services and can be filtered by person and date."],
      ["Microsoft Entra sign-in logs","These show authentication attempts rather than file operations."],
      ["Microsoft 365 usage reports","These measure adoption and activity levels, not an investigation trail of individual operations."]
    ],
    key: [0],
    read: {
      clues: [["single history of user and admin operations across Microsoft 365 services","The scope spans workloads and includes operations."]],
      rule: "Sign-ins show access attempts; a usage summary shows counts."
    },
    refs: ["audit","signIns"]
  },
  {
    id: "f2-watermark", skill: "purview", type: "single", form: 2,
    stem: ["A file shows an Internal sensitivity label. The label has no protection settings. An employee thinks the label automatically restricts readers."],
    ask: "What does the label do on its own?",
    options: [
      ["Encrypts the file for employees only","The label would need configured encryption to enforce that audience."],
      ["Classifies the file without changing who can read it","The label records sensitivity and other policies can use that classification."],
      ["Deletes the file after a fixed period","A retention setting, not a classification alone, controls deletion."]
    ],
    key: [1],
    read: {
      clues: [["no protection settings","A classification can exist without enforcement."]],
      rule: "Do not assume the word Internal implies an encryption configuration."
    },
    refs: ["labels"]
  },
  {
    id: "f2-conflict", skill: "purview", type: "single", form: 2,
    stem: ["A file is subject to ordinary policies that retain it for four years and seven years from creation. A third policy deletes it at two years. No priority cleanup or legal hold applies."],
    ask: "How long must the file be retained under these rules?",
    options: [
      ["Four years","This would be the longest requirement if the seven-year rule did not apply."],
      ["Two years","The deletion schedule cannot shorten an applicable preservation period."],
      ["Seven years","Retention beats ordinary deletion, and the longest preservation requirement wins."]
    ],
    key: [2],
    read: {
      clues: [["No priority cleanup or legal hold applies","Standard retention precedence applies."]],
      rule: "First check whether retention is required. Then compare the two retention periods."
    },
    refs: ["retention"]
  },
  {
    id: "f2-template", skill: "purview", type: "single", form: 2,
    stem: ["Completed expense forms have different amounts but all follow the same blank template. Purview should recognize variations of this specific form."],
    ask: "Which classification method is designed for this?",
    options: [
      ["Optical character recognition","It reads text in images but does not itself classify a document by template."],
      ["Exact data match","It targets specific values, not all versions of a changing form."],
      ["Document fingerprinting","It recognizes documents based on a common template even as people fill them in."]
    ],
    key: [2],
    read: {
      clues: [["all follow the same blank template","The recurring feature is a document layout, not a constant number."]],
      rule: "Choose a method that recognizes the form rather than individual field values."
    },
    refs: ["classifiers"]
  },
  {
    id: "f2-test", skill: "purview", type: "single", form: 2,
    stem: ["A proposed DLP policy might interrupt legitimate mail. The team wants to evaluate matches before enforcing restrictions."],
    ask: "What should the team do first?",
    options: [
      ["Block all matches without an override","That suits a tested policy with no exceptions, not this evaluation."],
      ["Leave the policy disabled","This avoids disruption but does not test matches against activity."],
      ["Deploy the policy in simulation mode","It helps assess impact before moving to more restrictive enforcement."]
    ],
    key: [2],
    read: {
      clues: [["evaluate matches before enforcing restrictions","The rule needs a trial against activity."]],
      rule: "Hard blocking is premature; waiting with no evaluation yields no evidence."
    },
    refs: ["dlp"]
  },
  {
    id: "f2-webonly", skill: "data", type: "single", form: 2,
    stem: ["A licensed organization wants Copilot to avoid web search only for prompts containing passport numbers. Permitted internal answers must still work."],
    ask: "Which control fits?",
    options: [
      ["DLP restriction on web searches for matching prompts","The sensitive information type triggers a web restriction while permitted internal sources remain available."],
      ["DLP restriction on processing the whole prompt","This prevents an answer entirely, which is too broad."],
      ["Disable web search for everyone","This would also affect prompts without passport numbers."]
    ],
    key: [0],
    read: {
      clues: [["avoid web search only for prompts containing passport numbers","The restriction is conditional on sensitive text in the prompt."]],
      rule: "Eliminate options that disable more than the external lookup on that request."
    },
    refs: ["dlpCopilot"]
  },
  {
    id: "f2-rights", skill: "data", type: "single", form: 2,
    stem: ["A SharePoint agent uses two libraries. A user can open the agent and Library A, but has no permission to Library B. Other controls allow A."],
    ask: "Which content is eligible for that user's answer?",
    options: [
      ["Content from both libraries","This would require permission to B as well as A."],
      ["Only content from A","The agent can draw on authorized sources without granting access to the other library."],
      ["No content from either library","One unavailable source does not revoke the user's rights to A."]
    ],
    key: [1],
    read: {
      clues: [["but has no permission to Library B","Access to the agent and access to its sources are separate."]],
      rule: "Test the user's rights to each library, not the agent owner's rights."
    },
    refs: ["spAgents"]
  },
  {
    id: "f2-oversight", skill: "data", type: "single", form: 2,
    stem: ["An AI system suggests original contract terms. The company wants a named human to remain responsible for the final decision."],
    ask: "Which responsible AI principle is the focus?",
    options: [
      ["Transparency","It helps explain the suggestion but does not assign decision authority."],
      ["Accountability","It keeps people in control of consequential decisions and responsible for outcomes."],
      ["Reliability and safety","It concerns consistent behavior and handling errors rather than who signs off."]
    ],
    key: [1],
    read: {
      clues: [["named human to remain responsible for the final decision","A person must own the outcome."]],
      rule: "Understanding a recommendation and taking responsibility for it are different jobs."
    },
    refs: ["responsibleAi"]
  },
  {
    id: "f2-AIhold", skill: "data", type: "single", form: 2,
    stem: ["A company must retain Copilot prompts and responses for two years. It is creating a new retention policy specifically for Microsoft 365 Copilot."],
    ask: "Which location should it select?",
    options: [
      ["Microsoft Copilot experiences","This location covers Microsoft 365 Copilot interactions in new retention policies."],
      ["SharePoint sites","This would cover site documents rather than the user's Copilot conversation."],
      ["Teams chats","Older combined settings can cause confusion. New Copilot retention is separate from ordinary Teams chat."]
    ],
    key: [0],
    read: {
      clues: [["new retention policy specifically for Microsoft 365 Copilot","The question concerns a new policy for AI interactions."]],
      rule: "Use the policy location for the messages, not the service that stores a hidden copy."
    },
    refs: ["retainAI"]
  },
  {
    id: "f2-query", skill: "risks", type: "multi", form: 2,
    stem: ["A legal search returned thousands of unrelated files. The investigator needs to narrow a search to one mailbox and a product phrase before exporting."],
    ask: "Which two changes should she make?",
    options: [
      ["Add the phrase as a keyword condition","It filters the mailbox content for the relevant words."],
      ["Create a hold on every site","A hold preserves content, not filters results, and every site is outside this scope."],
      ["Select the mailbox as a data source","It limits the locations searched to the relevant mailbox."],
      ["Export all current results","Export sends out the existing set, including irrelevant files."]
    ],
    key: [0,2],
    read: {
      clues: [["narrow a search to one mailbox and a product phrase","One condition concerns where to look and the other what to find."]],
      rule: "Exporting or preserving results does not narrow the original query."
    },
    refs: ["ediscoverySearch"]
  },
  {
    id: "f2-event", skill: "risks", type: "single", form: 2,
    stem: ["A DLP alert groups several events. You want to inspect the matched conditions of one event before classifying it."],
    ask: "Which part of the alert should you open?",
    options: [
      ["Events and the selected event's details","This shows information about the individual match and its conditions."],
      ["User activity summary","Use this for broader patterns when enabled, not for one rule's matching conditions."],
      ["The alert overview alone","It summarizes what happened across the alert instead of drilling into one event."]
    ],
    key: [0],
    read: {
      clues: [["inspect the matched conditions of one event","The evidence is specific to one occurrence."]],
      rule: "A summary of the alert or user is broader than the single match."
    },
    refs: ["dlpAlerts"]
  },
  {
    id: "f2-riskview", skill: "risks", type: "single", form: 2,
    stem: ["An admin used DSPM for AI to assess potential oversharing. In the unified DSPM experience the admin wants to run a data risk assessment."],
    ask: "Which area under Discover should the admin use?",
    options: [
      ["Activity explorer","It shows recorded actions, not the requested data risk assessment."],
      ["Data risk assessments","This is where the current solution evaluates potential oversharing and recommends changes."],
      ["Apps and agents","It inventories AI applications rather than assessing site exposure."]
    ],
    key: [1],
    read: {
      clues: [["run a data risk assessment","The goal is to assess exposure rather than list AI tools."]],
      rule: "Look for the assessment workflow, not a list of individual events."
    },
    refs: ["dspmMap","dspmOversharing"]
  },
  {
    id: "f2-privacy", skill: "risks", type: "single", form: 2,
    stem: ["A new insider risk reviewer sees substitute identifiers instead of employee names during routine triage."],
    ask: "What is the most likely explanation?",
    options: [
      ["The risk policies are disabled.","Turning off detection would not explain why existing activity has substitute names."],
      ["Insider Risk Management pseudonymizes users by default.","It substitutes identifiers to protect privacy while reviewers assess activity."],
      ["The employee accounts have all been deleted.","Account removal is not needed for this standard privacy behavior."]
    ],
    key: [1],
    read: {
      clues: [["substitute identifiers instead of employee names","The activity is present but the person's name is masked."]],
      rule: "A missing event and a hidden identity are different problems."
    },
    refs: ["irm"]
  },
  {
    id: "f2-person", skill: "sharing", type: "single", form: 2,
    stem: ["A contractor is leaving. You need to list all sites accessible to this specific user and the extent of that access."],
    ask: "Which data access governance report fits?",
    options: [
      ["Sharing links","It shows recent link creation rather than every site the contractor can reach."],
      ["Site permissions for users or groups","The report targets a named person or group and shows accessible sites."],
      ["Sensitivity label for files","This finds sites containing particular labels rather than tracing a user's access."]
    ],
    key: [1],
    read: {
      clues: [["list all sites accessible to this specific user","Start from an identity and work outward."]],
      rule: "Recent links are not a complete list of current permissions."
    },
    refs: ["dag"]
  },
  {
    id: "f2-channel", skill: "sharing", type: "single", form: 2,
    stem: ["A Teams-connected site has restricted access control. The team also uses a private channel with its own SharePoint site."],
    ask: "What should you do to enforce site access restriction on that channel site too?",
    options: [
      ["Rely on the parent site's restriction.","That would cover content stored on the parent, not this separate site."],
      ["Change only the team's display name.","A name change affects identification, not site access rules."],
      ["Configure restriction separately on the channel site.","The parent restriction does not automatically apply to private channel sites."]
    ],
    key: [2],
    read: {
      clues: [["a private channel with its own SharePoint site","The channel stores files in a separate site collection."]],
      rule: "Do not assume a policy on one site is inherited by a different site."
    },
    refs: ["rac","spPermissions"]
  },
  {
    id: "f2-recent", skill: "sharing", type: "single", form: 2,
    stem: ["You need to see where people created the most Anyone links in the last 28 days."],
    ask: "Which data access governance report fits?",
    options: [
      ["Site permissions snapshot","It measures the current permission structure, not the rate of new links."],
      ["Shared with Everyone except external users","This tracks broad internal sharing, a different audience from Anyone links."],
      ["Sharing links activity report","It identifies sites with recent link creation, including Anyone links."]
    ],
    key: [2],
    read: {
      clues: [["where people created the most Anyone links in the last 28 days","The metric is recent link creation."]],
      rule: "Current permission breadth and activity over a time window can differ."
    },
    refs: ["dag"]
  },
  {
    id: "f2-apps", skill: "features", type: "single", form: 2,
    stem: ["A company buys standalone Copilot licenses. An employee lacks a license for a particular Microsoft 365 application. She wants to use Copilot inside that application."],
    ask: "What else must the company check?",
    options: [
      ["Whether the employee owns a billing policy","Metered billing covers eligible usage, not the underlying application license."],
      ["Whether the employee can publish agents","That affects agent distribution, not the right to use the application."],
      ["Entitlement to the underlying application","Users need the app and service licenses for the experiences they use."]
    ],
    key: [2],
    read: {
      clues: [["She wants to use Copilot inside that application","An application has its own usage requirements."]],
      rule: "Buying an assistant is not the same as licensing every app it assists with."
    },
    refs: ["requirements"]
  },
  {
    id: "f2-vision", skill: "features", type: "single", form: 2,
    stem: ["An organization wants to turn off screen and camera sharing but keep voice in supported Copilot experiences."],
    ask: "Which Copilot control should an admin change?",
    options: [
      ["Copilot image generation","It controls creation of pictures, not visual input from the user."],
      ["Screen and camera sharing","This controls Vision without disabling voice."],
      ["Pin Copilot Chat","This changes navigation, not the information a conversation can use."]
    ],
    key: [1],
    read: {
      clues: [["turn off screen and camera sharing but keep voice","The restriction is on visual input."]],
      rule: "Distinguish looking at the user's screen from generating a picture."
    },
    refs: ["copilotSettings"]
  },
  {
    id: "f2-research", skill: "features", type: "single", form: 2,
    stem: ["A Researcher report includes public articles. The next assignment must use only work sources for this report. Public search remains permitted for others."],
    ask: "What should the user specify?",
    options: [
      ["Limit the research scope to workplace resources","Researcher lets the user specify sources for the task."],
      ["Include both web and work resources","This suits a market comparison but leaves public sources in scope."],
      ["Disable web search for the whole company","This would affect other work, violating the required scope."]
    ],
    key: [0],
    read: {
      clues: [["use only work sources for this report","The change applies to one research task."]],
      rule: "A tenant-wide policy is unnecessary when research scope is enough."
    },
    refs: ["researcher"]
  },
  {
    id: "f2-numbers", skill: "features", type: "single", form: 2,
    stem: ["Analyst needs to compare quarterly totals. The relevant spreadsheet is stored only on the user's device and has not been provided."],
    ask: "How should the user supply the data?",
    options: [
      ["Type the local path in the prompt.","A path describes where the user stores it but does not upload the data."],
      ["Ask Researcher to search public websites.","Web research can supply public figures, not this private local spreadsheet."],
      ["Attach the local spreadsheet to the request.","An upload provides the file so Analyst can calculate and compare totals."]
    ],
    key: [2],
    read: {
      clues: [["stored only on the user's device","The assistant needs the actual rows."]],
      rule: "A filename, link to an unrelated source or description is not a dataset."
    },
    refs: ["analyst"]
  },
  {
    id: "f2-spend", skill: "copilot", type: "single", form: 2,
    stem: ["A billing administrator wants service-level costs for metered SharePoint agents in the Microsoft 365 admin center."],
    ask: "Where should the administrator look?",
    options: [
      ["Billing and Cost Management","The service-level breakdown shows pay-as-you-go charges."],
      ["Copilot usage","It tracks engagement in apps, not the billed amount for each service."],
      ["Copilot readiness","This is for technical eligibility before deployment."]
    ],
    key: [0],
    read: {
      clues: [["service-level costs for metered SharePoint agents","The measure is money, not people or messages."]],
      rule: "Use the billing view rather than a usage or eligibility report."
    },
    refs: ["viewCost"]
  },
  {
    id: "f2-pause", skill: "copilot", type: "single", form: 2,
    stem: ["A licensed user is taking leave. Her active scheduled task must stop for a month but keep its configuration for later."],
    ask: "Which action fits?",
    options: [
      ["Delete","This removes the task instead of keeping an inactive entry."],
      ["Run now","This starts a run immediately instead of stopping future runs."],
      ["Pause","The task becomes inactive and remains available to manage."]
    ],
    key: [2],
    read: {
      clues: [["stop for a month but keep its configuration","This is a temporary stop."]],
      rule: "Preserve the existing task rather than removing it."
    },
    refs: ["schedule"]
  },
  {
    id: "f2-localize", skill: "copilot", type: "single", form: 2,
    stem: ["An administrator is publishing a Copilot organizational prompt. Staff need separate French and English wording in their own languages."],
    ask: "What should the administrator create?",
    options: [
      ["One English prompt with automatic translation","A single publication does not create localized copies."],
      ["One organizational prompt per language","Select the language on each version. Publication does not automatically translate it."],
      ["One pinned French prompt","It would promote the French version without supplying the English one."]
    ],
    key: [1],
    read: {
      clues: [["separate French and English wording","Each language requires its own prompt text."]],
      rule: "Pinning affects placement, not translation."
    },
    refs: ["orgPrompts"]
  },
  {
    id: "f2-assign", skill: "copilot", type: "multi", form: 2,
    stem: ["An administrator has spare Copilot seats and must assign one directly to a named employee in the Microsoft 365 admin center."],
    ask: "Which two pages each support this task?",
    options: [
      ["Cost Management","It helps investigate charges rather than grant a product to a user."],
      ["Copilot usage report","It shows adoption after deployment rather than directly assigning a seat."],
      ["Billing, then Licenses","Start with the product and assign a seat to the employee."],
      ["Active users","Start with the person and edit that user's licenses."]
    ],
    key: [2,3],
    read: {
      clues: [["assign one directly to a named employee","You can start with either the person or the product."]],
      rule: "Do not confuse licensing controls with places that show adoption or spend."
    },
    refs: ["assign"]
  },
  {
    id: "f2-install", skill: "agents", type: "single", form: 2,
    stem: ["An approved agent is available in the store. The administrator wants to deploy it to a department without manual installation by employees."],
    ask: "Which action should the administrator take?",
    options: [
      ["Assign a new owner","Ownership changes who maintains the agent, not who has it installed."],
      ["Install for the department group","This deploys the agent to selected people without requiring them to install it."],
      ["Publish to store again","Publication is the earlier step that makes it available for users to install."]
    ],
    key: [1],
    read: {
      clues: [["deploy it to a department without manual installation by employees","The agent is already approved but not deployed."]],
      rule: "Availability allows installation. It does not guarantee installation."
    },
    refs: ["agentActions","agentRequests"]
  },
  {
    id: "f2-vendor", skill: "agents", type: "single", form: 2,
    stem: ["The organization permits Microsoft and internal agents. Users must not install agents from external publishers through the catalog."],
    ask: "Which agent setting targets that distinction?",
    options: [
      ["User access","This scopes which users can access agents rather than filtering publisher categories."],
      ["Sharing","It controls who may share Agent Builder agents broadly, not which external publishers are allowed."],
      ["Agent and plugin access","It lets admins turn off the external publisher category while allowing other categories."]
    ],
    key: [2],
    read: {
      clues: [["not install agents from external publishers","The publisher category determines the rule."]],
      rule: "Do not block all users when the restriction concerns who built the agent."
    },
    refs: ["agentSettings"]
  },
  {
    id: "f2-reader", skill: "agents", type: "single", form: 2,
    stem: ["A specialist must approve agent requests without becoming a Global Administrator."],
    ask: "Which Microsoft Entra role should you assign?",
    options: [
      ["AI Administrator","This role can approve and manage agents without general global admin authority."],
      ["AI Reader","It permits inspection of agent details but not approval."],
      ["Reports Reader","It supports viewing information rather than changing agent configurations."]
    ],
    key: [0],
    read: {
      clues: [["approve agent requests without becoming a Global Administrator","The task changes agent availability."]],
      rule: "Read-only access to the registry is insufficient."
    },
    refs: ["agentRoles"]
  },
  {
    id: "f2-choice", skill: "agents", type: "single", form: 2,
    stem: ["A team copies an Agent Builder agent to Copilot Studio to add a workflow. The original's instructions change afterward. The copy must reflect the new instructions."],
    ask: "What should the team do?",
    options: [
      ["Wait for automatic synchronization.","There is no ongoing synchronization between these two versions."],
      ["Update and test the Copilot Studio copy.","It has separate configuration. Check the changes and any connections before publishing it."],
      ["Share the original with more people.","That changes the original's audience rather than updating the copy."]
    ],
    key: [1],
    read: {
      clues: [["The copy must reflect the new instructions","Copying takes a snapshot, not a live subscription."]],
      rule: "Do not assume the original and the copy share configuration."
    },
    refs: ["agentCompare"]
  }
];

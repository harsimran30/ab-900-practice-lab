"use strict";

const form1 = [
  {
    id: "f1-project", skill: "objects", type: "single", form: 1,
    stem: ["A project needs one membership list for Planner, a calendar and a SharePoint workspace."],
    ask: "Which object should you create?",
    options: [
      ["Microsoft 365 group","Members get shared services, including the site and calendar, from one group."],
      ["Distribution group","Use it for announcements. It distributes mail without provisioning that workspace."],
      ["Security group","It could grant rights to an existing site but would not provide the calendar and plan."]
    ],
    key: [0],
    read: {
      clues: [["one membership list for Planner, a calendar and a SharePoint workspace","The people need shared tools, not just permission."]],
      rule: "Check what comes with the group before choosing by its email address."
    },
    refs: ["groups"]
  },
  {
    id: "f1-relay", skill: "objects", type: "single", form: 1,
    stem: ["A supplier keeps its own email system. A representative needs an address book entry and an account in your organization, but no local mailbox."],
    ask: "Which Exchange recipient fits?",
    options: [
      ["Mail contact","A contact would suffice for directory lookup alone. It has no local account."],
      ["User mailbox","Choose this to host the person's mail here, not at the supplier."],
      ["Mail user","This joins a local account to an external email address."]
    ],
    key: [2],
    read: {
      clues: [["an account in your organization, but no local mailbox","The person signs in here but receives mail elsewhere."]],
      rule: "Separate where the messages go from whether the person can sign in."
    },
    refs: ["recipients"]
  },
  {
    id: "f1-car", skill: "objects", type: "single", form: 1,
    stem: ["Employees reserve a portable projector by inviting it to meetings."],
    ask: "Which Exchange object should represent it?",
    options: [
      ["Room list","It groups room mailboxes by location instead of representing one bookable device."],
      ["Equipment mailbox","It represents a movable resource and has a booking calendar."],
      ["Room mailbox","This would suit the auditorium, a fixed location, rather than the projector."]
    ],
    key: [1],
    read: {
      clues: [["portable projector","It is bookable and moves between rooms."]],
      rule: "A meeting invitation does not always reserve a place."
    },
    refs: ["resources"]
  },
  {
    id: "f1-outsider", skill: "objects", type: "single", form: 1,
    stem: ["A designer from another department must join one channel without joining its parent team. Both departments use the same tenant."],
    ask: "Which channel type should you choose?",
    options: [
      ["Standard","This would fit a discussion open to every member of the parent team."],
      ["Private","This limits participation to selected people who already belong to the team."],
      ["Shared","The designer can join just this channel and stay outside the team."]
    ],
    key: [2],
    read: {
      clues: [["one channel without joining its parent team","The designer needs a separate membership list."]],
      rule: "A private channel narrows team membership; it cannot extend it."
    },
    refs: ["teamsChannels","sharedChannels"]
  },
  {
    id: "f1-edit", skill: "objects", type: "single", form: 1,
    stem: ["A school must prevent selected students from editing chat messages they already sent."],
    ask: "Which policy should you assign in Teams admin center?",
    options: [
      ["Messaging policy","It can disable editing sent messages for the selected students."],
      ["Meeting policy","Use it for meeting features, not ordinary chat edits."],
      ["Teams channel policy","Use this to limit channel creation, not to freeze sent messages."]
    ],
    key: [0],
    read: {
      clues: [["editing chat messages they already sent","The rule affects writing in chat."]],
      rule: "Choose by the operation, not the place where the students meet."
    },
    refs: ["messaging","teamsPolicy"]
  },
  {
    id: "f1-context", skill: "principles", type: "single", form: 1,
    stem: ["Even on company Wi-Fi, an app evaluates identity, device health and risk before allowing access."],
    ask: "Which Zero Trust principle is most directly illustrated?",
    options: [
      ["Use least privilege","This would limit the scope or duration of permissions after deciding what is needed."],
      ["Verify explicitly","Each access decision uses evidence about this user and device."],
      ["Assume compromise (assume breach)","This guides containment and recovery if a system is already compromised."]
    ],
    key: [1],
    read: {
      clues: [["identity, device health and risk before allowing access","The network alone is not accepted as proof."]],
      rule: "Look for the checks that decide the request, rather than the amount of access granted."
    },
    refs: ["zeroTrust"]
  },
  {
    id: "f1-detonate", skill: "principles", type: "single", form: 1,
    stem: ["Security wants to open email files in a virtual test environment before delivering them to users."],
    ask: "Which Defender capability fits?",
    options: [
      ["Safe Links","It checks destinations when people follow links, not file behavior."],
      ["Safe Attachments","It tests attached files in isolation, a process called detonation."],
      ["Threat analytics","Its reports explain campaigns rather than testing each arriving file."]
    ],
    key: [1],
    read: {
      clues: [["open email files in a virtual test environment","The file must run away from the user's device."]],
      rule: "A link check does not evaluate what an attachment does when opened."
    },
    refs: ["safeAttachments","safeLinks","threatAnalytics"]
  },
  {
    id: "f1-signals", skill: "principles", type: "multi", form: 1,
    stem: ["An incident begins in an employee's Exchange email and spreads to a laptop."],
    ask: "Which two Defender products specifically protect these two workloads?",
    options: [
      ["Defender for Endpoint","The laptop is the endpoint. This service detects threats on the device."],
      ["Defender for Office 365","It covers mail and collaboration, including the initial email."],
      ["Defender for Cloud Apps","It covers risks in cloud applications, not the laptop endpoint or the dedicated mail layer."],
      ["Defender for Identity","Use this for attacks on identities, such as suspicious Active Directory activity."]
    ],
    key: [0,1],
    read: {
      clues: [["Exchange email and spreads to a laptop","Map each workload to one product."]],
      rule: "Look for the source of each signal, not a general identity or cloud app service."
    },
    refs: ["xdr"]
  },
  {
    id: "f1-news", skill: "principles", type: "single", form: 1,
    stem: ["A security manager asks for research reports on emerging campaigns and wants to understand the organization's exposure."],
    ask: "What should you open in Microsoft Defender?",
    options: [
      ["Alerts","These are individual detections rather than research on a campaign."],
      ["Threat analytics","It provides expert reports on active threats and their relevance to your environment."],
      ["Incidents","Open these to piece together related alerts from a particular attack."]
    ],
    key: [1],
    read: {
      clues: [["research reports on emerging campaigns","The manager wants intelligence, not just a record of local events."]],
      rule: "Choose research about threats over evidence about a single detection."
    },
    refs: ["threatAnalytics","incidents","xdr"]
  },
  {
    id: "f1-logchange", skill: "security", type: "single", form: 1,
    stem: ["An administrator suspects someone changed the owners of a directory group yesterday."],
    ask: "Where in Microsoft Entra should you look for the actor and time?",
    options: [
      ["Sign-in logs","Use these to investigate an access attempt, not a group edit."],
      ["Provisioning logs","Use these for automatic provisioning operations such as creating an account in another app."],
      ["Audit logs","Directory changes show the actor, target and time of the change."]
    ],
    key: [2],
    read: {
      clues: [["changed the owners of a directory group","The object was changed, not merely accessed."]],
      rule: "A successful sign-in near that time does not prove who made the edit."
    },
    refs: ["auditLogs","signIns"]
  },
  {
    id: "f1-simulate", skill: "security", type: "single", form: 1,
    stem: ["Before enforcing a new Conditional Access policy, you need results from actual sign-ins over the next week without blocking users."],
    ask: "Which policy state should you select?",
    options: [
      ["On","Use this after testing when the new requirements should affect access."],
      ["Off","This stops policy evaluation rather than measuring its effect."],
      ["Report-only","Entra evaluates the rule and records results without enforcing it."]
    ],
    key: [2],
    read: {
      clues: [["actual sign-ins over the next week without blocking users","You want real traffic but no enforcement."]],
      rule: "A disabled rule cannot tell you how many sign-ins would fail it."
    },
    refs: ["reportOnly","whatIf"]
  },
  {
    id: "f1-instance", skill: "security", type: "single", form: 1,
    stem: ["A vendor registered an app in its own tenant. You must inspect permissions granted to its local service principal in yours."],
    ask: "Which Entra page should you open?",
    options: [
      ["Conditional Access","It can put conditions on app access but does not list what the app was granted."],
      ["Enterprise applications","It lists local app instances and their granted permissions."],
      ["App registrations","This is for definitions in the home tenant, here the vendor's directory."]
    ],
    key: [1],
    read: {
      clues: [["permissions granted to its local service principal","A service principal represents this app in your directory."]],
      rule: "Do not look for the vendor's original definition in your own registrations."
    },
    refs: ["appObjects"]
  },
  {
    id: "f1-rules", skill: "security", type: "single", form: 1,
    stem: ["A directory group must add and remove employees when their department changes. No administrator should edit its membership by hand."],
    ask: "Which membership type fits?",
    options: [
      ["Dynamic user","A rule based on the user's department updates the membership automatically."],
      ["Dynamic device","This evaluates attributes of devices, not the department of their users."],
      ["Assigned","This fits a handpicked group whose membership an administrator maintains."]
    ],
    key: [0],
    read: {
      clues: [["add and remove employees when their department changes","Department is an attribute of a user."]],
      rule: "Check both who the members are and how they enter the group."
    },
    refs: ["entraGroups"]
  },
  {
    id: "f1-publish", skill: "purview", type: "single", form: 1,
    stem: ["A new sensitivity label exists in Purview. Only legal staff should see it as a choice in Word."],
    ask: "What should you configure?",
    options: [
      ["An encryption rule for Legal","That can limit who reads a protected file but does not publish the label."],
      ["A label publishing policy for Legal","Publishing to the group makes the label available for its members to apply."],
      ["A retention policy for Legal","This manages how long to keep content, not the Word label menu."]
    ],
    key: [1],
    read: {
      clues: [["Only legal staff should see it as a choice","The audience for applying the label matters."]],
      rule: "Who can select a label is different from who can open protected content."
    },
    refs: ["labels"]
  },
  {
    id: "f1-both", skill: "purview", type: "multi", form: 1,
    stem: ["An invoice must carry one confidentiality classification and a separate seven-year retention rule. Both must apply directly to this item."],
    ask: "Which two labels can coexist on it?",
    options: [
      ["A Confidential sensitivity label","It identifies the classification and can apply protection."],
      ["A second Internal sensitivity label","Choose this instead of Confidential for a lower classification, not as an additional sensitivity label."],
      ["A second three-year retention label","It would specify a different time, not the required seven years."],
      ["A seven-year retention label","It gives this invoice its own retention period alongside the classification."]
    ],
    key: [0,3],
    read: {
      clues: [["one confidentiality classification and a separate seven-year retention rule","One decision is about protection, the other about time."]],
      rule: "An item can have one sensitivity label from the organization, not two."
    },
    refs: ["labels","retention"]
  },
  {
    id: "f1-move", skill: "purview", type: "single", form: 1,
    stem: ["A document moves to another SharePoint site in the same tenant. Its own retention settings must follow it even though the destination has no policy."],
    ask: "What should you use?",
    options: [
      ["Retention label","The item's label persists when it moves within Microsoft 365."],
      ["Source site retention policy","It governs the source location and may keep a copy there, not extend the settings to the new site."],
      ["Sensitivity label","It can travel too, but it describes sensitivity rather than retention time."]
    ],
    key: [0],
    read: {
      clues: [["own retention settings must follow it","The rule needs to travel with this item."]],
      rule: "Preserving a copy at the old site is not the same as governing the moved item."
    },
    refs: ["retention"]
  },
  {
    id: "f1-tip", skill: "purview", type: "single", form: 1,
    stem: ["A user is about to send sensitive material. The policy should warn the sender and let them justify an exception before sending."],
    ask: "Which DLP behavior should you choose?",
    options: [
      ["Block without override","Use this if no sender may make an exception."],
      ["Block with an override and justification","The policy tip lets the user explain why this particular message must go through."],
      ["Record the event without a tip","Use silent monitoring to assess activity, not to ask for a reason."]
    ],
    key: [1],
    read: {
      clues: [["warn the sender and let them justify an exception","A legitimate exception must remain possible."]],
      rule: "A hard block is too strict and an administrator alert alone never asks the sender."
    },
    refs: ["dlp"]
  },
  {
    id: "f1-bing", skill: "data", type: "single", form: 1,
    stem: ["A user asks a lengthy question in Word about a supplier in an open file. Copilot uses web search. What goes to Bing for the lookup?"],
    ask: "Choose the best description of the search text.",
    options: [
      ["The entire Word document","The file provides context inside Copilot. It is not sent wholesale for web search."],
      ["The user's Entra name and tenant ID","These identify the account but are excluded from the generated search query."],
      ["Selected search terms","Copilot constructs a query from useful terms, potentially informed by the open file."]
    ],
    key: [2],
    read: {
      clues: [["What goes to Bing","The question asks about the generated query, not the answer."]],
      rule: "A few terms can come from a document without sending the whole document."
    },
    refs: ["webSearch"]
  },
  {
    id: "f1-history", skill: "data", type: "single", form: 1,
    stem: ["An administrator says Copilot cannot keep prompts and answers in activity history because they do not train the foundation models."],
    ask: "Which statement corrects the misunderstanding?",
    options: [
      ["Only model training creates stored records.","History supports recall and compliance even when no training occurs."],
      ["Only the prompt is stored, never the answer.","The answer and citations can also be part of the interaction record."],
      ["Interactions can be stored without training the models.","Microsoft 365 keeps interaction history under its protections without using it for foundation model training."]
    ],
    key: [2],
    read: {
      clues: [["prompts and answers in activity history","Saving a record is different from teaching a model."]],
      rule: "Check storage and training separately."
    },
    refs: ["privacy","edp"]
  },
  {
    id: "f1-priority", skill: "data", type: "single", form: 1,
    stem: ["A supported Copilot task creates a file using two labeled documents. Public has low priority; Internal has high priority. Label inheritance is supported."],
    ask: "Which label should the new file inherit?",
    options: [
      ["Neither label","That could happen where inheritance is unsupported. Here it is supported."],
      ["Internal","It has the higher configured priority of the two sources."],
      ["Public","It would fit a file generated solely from the low-priority source."]
    ],
    key: [1],
    read: {
      clues: [["Label inheritance is supported","The destination supports carrying over a label."]],
      rule: "Priority, not source order or file size, decides."
    },
    refs: ["copilotProtection"]
  },
  {
    id: "f1-explain", skill: "data", type: "single", form: 1,
    stem: ["An AI assistant recommends a supplier. The buyer needs to understand why the system made the recommendation."],
    ask: "Which responsible AI principle most directly addresses this?",
    options: [
      ["Privacy and security","This protects supplier information from unauthorized access, not the explanation of a decision."],
      ["Fairness","This would be central if comparable suppliers received unjustifiably different treatment."],
      ["Transparency","It helps people understand how an AI system reached a result."]
    ],
    key: [2],
    read: {
      clues: [["understand why the system made the recommendation","The missing piece is an understandable explanation."]],
      rule: "No difference between groups or disclosure of private information is described."
    },
    refs: ["responsibleAi"]
  },
  {
    id: "f1-evidence", skill: "risks", type: "single", form: 1,
    stem: ["A Compliance Manager assessment identifies a gap. You must assign the work and attach test evidence for a recommended fix."],
    ask: "Which record should you update?",
    options: [
      ["Improvement action","It holds the assignee, implementation status, notes and supporting evidence."],
      ["Compliance score","Use it to measure progress. The number itself is not an assignable task."],
      ["Regulation template","It supplies a starting set of controls, not the evidence for one fix."]
    ],
    key: [0],
    read: {
      clues: [["assign the work and attach test evidence","The requirement is to track remediation, not just measure it."]],
      rule: "Work on the task beneath the assessment rather than the resulting score."
    },
    refs: ["improve","complianceManager"]
  },
  {
    id: "f1-list", skill: "risks", type: "single", form: 1,
    stem: ["An investigator already has access to the Data Explorer tab. She needs item locations but not file contents. Give the minimum extra access."],
    ask: "Which role group should you add?",
    options: [
      ["Data Explorer List viewer","It grants the list and locations without the separate right to read file contents."],
      ["Both Data Explorer viewer groups","This covers listing and reading. Choose both only if both jobs are required."],
      ["Data Explorer Content viewer","This lets authorized investigators inspect content, which she does not need."]
    ],
    key: [0],
    read: {
      clues: [["item locations but not file contents","Listing and reading are separate permissions."]],
      rule: "Avoid granting a content viewer role when the list alone is enough."
    },
    refs: ["dataExplorer"]
  },
  {
    id: "f1-pattern", skill: "risks", type: "single", form: 1,
    stem: ["A reviewer confirms that an unusual download was normal work on an approved migration. The insider risk alert requires no further investigation."],
    ask: "What should the reviewer do?",
    options: [
      ["Open an investigation case","A case is useful when the evidence is still concerning or unclear."],
      ["Dismiss the alert","This ends triage for an alert that does not warrant a case."],
      ["Disable the policy","This changes future monitoring for everyone in scope, not just this event."]
    ],
    key: [1],
    read: {
      clues: [["normal work on an approved migration","The evidence explains the activity."]],
      rule: "A real event can be harmless. Do not disable detection for future events."
    },
    refs: ["irm"]
  },
  {
    id: "f1-queue", skill: "risks", type: "single", form: 1,
    stem: ["A reviewer is unsure whether a Teams message violates policy. She needs a second reviewer's opinion before deciding."],
    ask: "Which Communication Compliance action fits?",
    options: [
      ["Report as misclassified","Use it when confident the detection was wrong, not when still unsure."],
      ["Notify the user","This is appropriate after deciding a warning is warranted."],
      ["Escalate to another reviewer","It routes the issue for additional judgment."]
    ],
    key: [2],
    read: {
      clues: [["a second reviewer's opinion","Another person must assess the same match."]],
      rule: "Closing or warning the sender would assume a decision already exists."
    },
    refs: ["commCompliance"]
  },
  {
    id: "f1-oldlinks", skill: "sharing", type: "single", form: 1,
    stem: ["A site has many old grants but no recent changes. You need a snapshot of permissions across all sites to find unusually broad access."],
    ask: "Which data access governance report should you run?",
    options: [
      ["Site permissions across your organization","This shows current exposure across sites regardless of when it began."],
      ["Sharing links","It focuses on recently created links, not all current access."],
      ["Sensitivity label applied to files","It locates labeled content rather than measuring the breadth of permissions."]
    ],
    key: [0],
    read: {
      clues: [["snapshot of permissions across all sites","You need a baseline, including older permissions."]],
      rule: "Recent sharing activity can be empty even when access is broad."
    },
    refs: ["dag"]
  },
  {
    id: "f1-gate", skill: "sharing", type: "single", form: 1,
    stem: ["A site uses restricted access control. Ali has file permission but is outside the control group. Jo is in the group but has no permission. Mei has both. No other controls apply."],
    ask: "Who can open the file?",
    options: [
      ["Mei only","She has both the normal file right and membership in the allowed group."],
      ["Jo and Mei","Jo passes the group check but still needs a normal grant."],
      ["Ali and Mei","Ali could open it without the restriction. His existing permission alone no longer suffices."]
    ],
    key: [0],
    read: {
      clues: [["Mei has both","The policy adds a second requirement."]],
      rule: "Group membership is a gate, not a grant."
    },
    refs: ["rac"]
  },
  {
    id: "f1-confirm", skill: "sharing", type: "single", form: 1,
    stem: ["All sites have owners and regular use. The organization needs periodic confirmation that each site still has a business purpose."],
    ask: "Which SharePoint policy fits?",
    options: [
      ["Site attestation","It asks owners or admins to confirm that the site is still needed."],
      ["Inactive site","This targets a lack of activity, not sites that remain busy."],
      ["Site ownership","It checks the number of owners rather than asking for justification."]
    ],
    key: [0],
    read: {
      clues: [["periodic confirmation that each site still has a business purpose","Even busy sites need a human decision."]],
      rule: "An owner count and a last-used date do not confirm business need."
    },
    refs: ["siteLifecycle"]
  },
  {
    id: "f1-pins", skill: "features", type: "single", form: 1,
    stem: ["People have Copilot Chat access. IT wants to make Chat easier to find in supported app navigation without changing licenses."],
    ask: "Which setting fits?",
    options: [
      ["Copilot self-service purchases","This governs trials and purchases, not where Chat appears."],
      ["Pin the app to the Windows taskbar","That puts a shortcut on the desktop taskbar, not inside apps."],
      ["Pin Copilot Chat","It places Chat in supported navigation for users who have access."]
    ],
    key: [2],
    read: {
      clues: [["make Chat easier to find in supported app navigation","This is about visibility inside apps."]],
      rule: "Do not confuse a navigation shortcut with access rights."
    },
    refs: ["copilotSettings"]
  },
  {
    id: "f1-public", skill: "features", type: "single", form: 1,
    stem: ["A Copilot Chat Basic user can install permitted declarative agents. Metered billing is off."],
    ask: "Which agent can the user use without metered work-data access?",
    options: [
      ["An agent using a shared SharePoint library","This uses shared tenant data, requiring an appropriate license or billing."],
      ["An agent using shared internal connector content","A connector does not turn private organizational content into public web data."],
      ["An agent using instructions and public websites","This type is included with basic chat, subject to store settings."]
    ],
    key: [2],
    read: {
      clues: [["Metered billing is off","Look for an included knowledge source."]],
      rule: "Separate public sources from shared organizational content."
    },
    refs: ["agentsChat"]
  },
  {
    id: "f1-component", skill: "features", type: "single", form: 1,
    stem: ["A travel agent correctly explains the rules. It must now create a booking in an external service when the user confirms."],
    ask: "Which component performs that work?",
    options: [
      ["An action","An integrated action can call the booking service to make the change."],
      ["A knowledge source","This would supply fares or policy text to read, not submit a booking."],
      ["Response instructions","They guide behavior and wording but cannot by themselves write to the service."]
    ],
    key: [0],
    read: {
      clues: [["create a booking in an external service","The request changes a business record."]],
      rule: "Reading a policy or rewriting a response cannot create a reservation."
    },
    refs: ["agentsOverview"]
  },
  {
    id: "f1-brief", skill: "features", type: "single", form: 1,
    stem: ["A researcher needs a detailed comparison of internal proposals. Public web search is disabled by the administrator. All proposals are available to her."],
    ask: "What can Researcher do?",
    options: [
      ["Override the policy with its web toggle","User preferences cannot restore a source the admin disabled."],
      ["Run only after web access is enabled","The web adds fresh public material but is not required for internal research."],
      ["Use permitted work content without live web search","Researcher can work from accessible internal sources and respects the web policy."]
    ],
    key: [2],
    read: {
      clues: [["Public web search is disabled","The restriction affects one source, not the entire tool."]],
      rule: "Do not assume deep research always needs the public web."
    },
    refs: ["researcher","webSearch"]
  },
  {
    id: "f1-rate", skill: "copilot", type: "single", form: 1,
    stem: ["The usage report shows 120 enabled users, 30 active users and 600 prompts during the same period."],
    ask: "What is the active users rate?",
    options: [
      ["25%","Thirty of 120 enabled people used Copilot, or one in four."],
      ["75%","This describes the 90 enabled users who were not active."],
      ["5%","That compares 30 people with 600 prompts, mixing two different units."]
    ],
    key: [0],
    read: {
      clues: [["120 enabled users, 30 active users","Count distinct people, not prompts."]],
      rule: "Use enabled users as the denominator."
    },
    refs: ["usageReport"]
  },
  {
    id: "f1-funding", skill: "copilot", type: "multi", form: 1,
    stem: ["A billing administrator is setting up Copilot Chat pay-as-you-go. The wizard needs Azure billing resources in the Microsoft 365 tenant."],
    ask: "Which two resources are required?",
    options: [
      ["An Azure subscription","It is the subscription against which usage is billed."],
      ["A SharePoint site","It can host knowledge but is not an Azure billing resource."],
      ["An Azure resource group","It must be in that subscription for setup."],
      ["An Exchange shared mailbox","It could receive team mail, not host the billing configuration."]
    ],
    key: [0,2],
    read: {
      clues: [["Azure billing resources in the Microsoft 365 tenant","The charges need an Azure destination."]],
      rule: "Choose the billing container and its resource grouping, not a place to keep content."
    },
    refs: ["paygSetup"]
  },
  {
    id: "f1-gallery", skill: "copilot", type: "single", form: 1,
    stem: ["A good prompt is already saved under Your prompts. Only one Teams team should receive it for reuse."],
    ask: "What should the author choose?",
    options: [
      ["Share to team","It adds the saved prompt to the selected team's prompt collection."],
      ["Publish an organizational prompt","Use this for centrally managed suggestions across the organization."],
      ["Schedule this","Choose this to run it repeatedly, not to let teammates run it on demand."]
    ],
    key: [0],
    read: {
      clues: [["one Teams team should receive it for reuse","The goal is to distribute a reusable prompt to one team."]],
      rule: "Saving it again keeps it personal. Publishing it centrally would widen the audience."
    },
    refs: ["teamPrompts","promptGallery"]
  },
  {
    id: "f1-impact", skill: "copilot", type: "single", form: 1,
    stem: ["A director wants estimated savings and the effect of Copilot on work using a ready-made leadership view."],
    ask: "Which tool should you recommend?",
    options: [
      ["Pay-as-you-go Cost Management","It tracks the cost of metered services rather than benefits to staff."],
      ["Copilot Dashboard in Viva Insights","It combines adoption and impact metrics with estimated value."],
      ["Copilot readiness report","Use this to plan deployment and check eligibility."]
    ],
    key: [1],
    read: {
      clues: [["estimated savings and the effect of Copilot on work","The director wants more than a count of users."]],
      rule: "A cost report shows spending, not estimated productivity benefits."
    },
    refs: ["copilotAnalytics","copilotReports"]
  },
  {
    id: "f1-trial", skill: "agents", type: "single", form: 1,
    stem: ["In Agent Builder you finished configuring an agent. You want to try sample questions before sharing it."],
    ask: "Which area should you use?",
    options: [
      ["Configure","Use this to change instructions or knowledge when a test fails."],
      ["Share","Use this after testing to grant other people access."],
      ["Try it","Use the test experience to inspect answers and refine the agent."]
    ],
    key: [2],
    read: {
      clues: [["try sample questions before sharing","You need to see actual responses privately."]],
      rule: "Changing settings is not the same as exercising them."
    },
    refs: ["agentBuild"]
  },
  {
    id: "f1-coowner", skill: "agents", type: "single", form: 1,
    stem: ["A maker wants a colleague to maintain instructions and manage who can use an Agent Builder agent. All other staff should only chat."],
    ask: "What should the colleague receive?",
    options: [
      ["Can edit access through a group","Groups can receive chat access, not ownership. Add owners individually."],
      ["Can edit access as an individual","This makes the colleague an owner with management rights."],
      ["Can chat access as an individual","It allows use but not changes to the agent."]
    ],
    key: [1],
    read: {
      clues: [["maintain instructions and manage who can use","Maintenance requires an ownership role."]],
      rule: "A conversation link alone does not grant editing rights."
    },
    refs: ["agentShare"]
  },
  {
    id: "f1-pending", skill: "agents", type: "single", form: 1,
    stem: ["An approved store agent has a new version. Its update is pending administrator approval. The existing version is still allowed."],
    ask: "Which version can current users access?",
    options: [
      ["The previous approved version","It stays available until an administrator approves the store update."],
      ["Neither version","A block could stop existing use, but a pending update does not do that."],
      ["Only the submitted update","It becomes the store version after approval, not merely submission."]
    ],
    key: [0],
    read: {
      clues: [["update is pending administrator approval","The update has not replaced the approved release."]],
      rule: "Do not confuse a pending update with a first-time submission."
    },
    refs: ["agentRequests"]
  },
  {
    id: "f1-scope", skill: "agents", type: "single", form: 1,
    stem: ["The Microsoft 365 agent registry lists more agents than Power Platform inventory. Partner agents are present in the tenant."],
    ask: "Which difference can explain the counts?",
    options: [
      ["Power Platform inventory excludes all drafts.","It includes supported drafts as well as published agents."],
      ["The registry also includes partner agents.","It covers agents across platforms. Power Platform inventory focuses on those built there."],
      ["The registry counts only installed agents.","Registration can precede availability or installation. It is not an installation report."]
    ],
    key: [1],
    read: {
      clues: [["Partner agents are present","The two inventories cover different platforms."]],
      rule: "Both can show drafts, so publication status alone is not the distinction."
    },
    refs: ["agentCounts"]
  }
];

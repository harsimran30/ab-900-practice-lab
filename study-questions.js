"use strict";

/*
  Original study questions. IDs are saved in learners' browsers: never rename or reuse one.

  type         "single" or "multi"
  card         the Review today card (review-cards.js) that practices the same idea
  options      [text, why it fits or fails here, and when it would fit]
  key          indexes of the correct options
  read.clues   [exact words from the question, what they tell you]
  read.rule    how to rule out the tempting options
  refs         keys from sources.js
*/
const studyQuestions = [
  {
    id: "obj-service-plan", skill: "objects", type: "single", card: "c-service-plan",
    stem: ["Mia's only license is Microsoft 365 E3 with Teams, assigned directly. She needs email and Word, but she must not have access to Microsoft Teams."],
    ask: "What should you do?",
    options: [
      ["Assign a second Microsoft 365 E3 license to Mia.","A second license of the same kind doesn't take anything away. You add a license when a person needs a service that they don't have."],
      ["Unassign the E3 license from Mia's account.","This removes everything in the license, including email and Word. It fits when a person no longer needs any of the services."],
      ["Turn off the Teams app in Mia's license assignment.","A license contains many apps and services. You can turn one off and leave the others on, so Mia keeps email and Word."],
      ["Remove Mia from every team that she belongs to.","Mia would lose those teams, but she could still open Teams and chat. This fits when she needs Teams but not a certain team."]
    ],
    key: [2],
    read: {
      clues: [["needs email and Word","She must keep part of the license."],["must not have access to Microsoft Teams","One service has to go."]],
      rule: "Ask how much each option removes. One removes too much, one removes too little, and one removes nothing."
    },
    refs: ["assign"]
  },
  {
    id: "obj-group-license", skill: "objects", type: "single", card: "c-service-plan",
    stem: ["New sales staff join every week. Each person is added to a security group named Sales.","Everyone in Sales needs the same license. You want each new member to get it without a separate step."],
    ask: "What should you do?",
    options: [
      ["Assign the license to each person in Sales.","It works today, but somebody must repeat it for every new person. It fits a one-off need for one or two people."],
      ["Make the owner of Sales a License Administrator.","The owner could then assign licenses by hand. It gives a person more power and still leaves a separate step."],
      ["Create a shared mailbox for the Sales group.","A shared mailbox is a place for email. It doesn't give licenses to the people who use it."],
      ["Assign the license to the Sales group.","This is group-based licensing. People who join the group get the license, and you manage one assignment."]
    ],
    key: [3],
    read: {
      clues: [["added to a security group named Sales","The group already exists and is kept up to date."],["without a separate step","The license must follow the membership."]],
      rule: "Two options can give the right license, but only one does it with no extra work for each new person."
    },
    refs: ["groupLicense"]
  },
  {
    id: "obj-custom-domain", skill: "objects", type: "single", card: "c-tenant",
    stem: ["Contoso users sign in with addresses that end in contoso.onmicrosoft.com. The company owns the name contoso.com and wants to use it for sign-in and email."],
    ask: "What should you do first in the Microsoft 365 admin center?",
    options: [
      ["Add contoso.com on the Domains page.","You add the domain and prove that you own it. Then you can use it in user names and email addresses."],
      ["Create a distribution group named contoso.com.","A distribution group sends mail to a list of people. It fits when one address must reach many people."],
      ["Change the organization name to contoso.com.","The organization name is a label in the company profile. It doesn't change addresses."],
      ["Rename contoso.onmicrosoft.com to contoso.com.","You don't turn the starting domain into another name. You add the custom domain beside it."]
    ],
    key: [0],
    read: {
      clues: [["owns the name contoso.com","The name exists already. Microsoft 365 needs to know about it."],["sign-in and email","Both use the domain, which is the part after the @ sign."]],
      rule: "Look for the setting that controls the text after the @ sign. A display name and a group don't."
    },
    refs: ["addDomain","domain"]
  },
  {
    id: "obj-release", skill: "objects", type: "single", card: "c-tenant",
    stem: ["You want ten IT staff to see new Microsoft 365 features before everyone else. All other users should get features at the normal time."],
    ask: "Which organization setting should you change?",
    options: [
      ["Release preferences","Choose Targeted release for selected users and add the ten people. Everybody else stays on Standard release."],
      ["Group-based licensing","This gives a license to the members of a group. It fits when people need a product, not an early look at a feature."],
      ["Self-service purchases","This controls whether users can start trials or buy products themselves. It doesn't change when features arrive."],
      ["Custom domains","Domains control addresses such as mia@contoso.com. They have no effect on feature timing."]
    ],
    key: [0],
    read: {
      clues: [["new Microsoft 365 features before everyone else","The question is about timing, not about access to a product."],["ten IT staff","You need the option for selected users."]],
      rule: "Say what each option controls in one word: timing, buying, addresses, products. Only timing matches."
    },
    refs: ["release","adminCenter"]
  },
  {
    id: "obj-shared-mailbox", skill: "objects", type: "single", card: "c-group-type",
    stem: ["Four people answer email that customers send to help@contoso.com. They must read the same messages in one place and reply as help@contoso.com."],
    ask: "What should you create?",
    options: [
      ["A room mailbox","A room mailbox lets people book a place, such as a meeting room. It isn't for customer email."],
      ["A mail contact","A mail contact points to the address of someone outside your organization. It has no mailbox that your staff can open."],
      ["A shared mailbox","Several people can open the same mailbox and send from its address."],
      ["A distribution group","Each member gets a separate copy, so nobody sees what the others have done. It fits when you only need to send news to many people."]
    ],
    key: [2],
    read: {
      clues: [["read the same messages in one place","One mailbox, not four copies."],["reply as help@contoso.com","They need to send from the shared address."]],
      rule: "The distribution group is the tempting choice because it also has one address. Check where the message ends up."
    },
    refs: ["sharedMailbox","recipients"]
  },
  {
    id: "obj-mail-contact", skill: "objects", type: "single", card: "c-group-type",
    stem: ["An outside consultant uses the address lee@fabrikam.com. Your staff want to find Lee in your organization's address list.","Lee must not have an account in your organization."],
    ask: "What should you create in the Exchange admin center?",
    options: [
      ["A mail user","This also shows an outside address, but it includes a user account in your organization. It fits when Lee must sign in too."],
      ["A user mailbox","This gives a person a mailbox inside your organization. Lee already has a mailbox at Fabrikam."],
      ["A shared mailbox","This is for several of your own people to work in one mailbox. It doesn't represent Lee."],
      ["A mail contact","It shows an outside person in your address list and holds the outside address. It has no account."]
    ],
    key: [3],
    read: {
      clues: [["find Lee in your organization's address list","You need a mail object that people can look up."],["must not have an account","This removes the mail user."]],
      rule: "Mail contact and mail user look alike. Remember the difference: a mail user has an account."
    },
    refs: ["recipients","contacts"]
  },
  {
    id: "obj-site-visitors", skill: "objects", type: "single", card: "c-site",
    stem: ["You have a SharePoint communication site for company news. All staff must be able to read it. They must not be able to change it."],
    ask: "Which SharePoint group should you add the staff to?",
    options: [
      ["Visitors","The default permission level for this group is Read."],
      ["Members","The default level is Edit, so staff could change pages and files. It fits the people who write the news."],
      ["Site admins","Site admins manage the whole site. That is much more than reading."],
      ["Owners","The default level is Full Control. It fits the few people who manage the site."]
    ],
    key: [0],
    read: {
      clues: [["must be able to read it","Read is enough."],["must not be able to change it","This removes every level that includes editing."]],
      rule: "Choose the lowest level that still lets people do the task. Anything above Read breaks the second requirement."
    },
    refs: ["spGroups"]
  },
  {
    id: "obj-sp-center", skill: "objects", type: "multi", card: "c-site",
    stem: ["You open the SharePoint admin center."],
    ask: "Which two tasks can you do there?",
    options: [
      ["Create a site.","The Active sites page lists the sites in your organization and lets you create new ones."],
      ["Change the sharing settings for a site.","Sharing for one site, or for the whole organization, is managed here."],
      ["Create a Teams messaging policy.","Policies for Teams chat are in the Teams admin center."],
      ["Create a distribution group.","This is a mail object. Use the Exchange admin center or the Microsoft 365 admin center."],
      ["Create a custom sign-in policy in the Conditional Access policy editor.","The full policy editor is in the Microsoft Entra admin center. SharePoint has shortcuts for some predefined controls, not the general editor."]
    ],
    key: [0,1],
    read: {
      clues: [["SharePoint admin center","Think about its objects: sites, libraries, and files."]],
      rule: "Match each option to its object. A mail group belongs to Exchange, chat belongs to Teams, and sign-in belongs to Entra."
    },
    refs: ["spSites","distribution","messaging","ca","spDevice"]
  },
  {
    id: "obj-private-channel", skill: "objects", type: "single", card: "c-site",
    stem: ["A team named Finance has 40 members. Five of the members need a place in the same team to discuss salaries. The other members must not see the conversation. Teams must enforce membership in Finance as a condition for joining the channel."],
    ask: "What should you create?",
    options: [
      ["A shared channel in Finance","It could limit the conversation to five people, but it also allows people outside Finance to join. It doesn't require membership in the parent team."],
      ["A public team named Salaries","Anyone in the organization can join a public team. The information would be less protected, not more."],
      ["A standard channel in Finance","Every member of the team can open a standard channel. It fits topics that the whole team can see."],
      ["A private channel in Finance","Only the people who are added to the channel can open it. They must already be members of the team."]
    ],
    key: [3],
    read: {
      clues: [["Five of the members","All five people are already in the team."],["other members must not see","The channel must be limited to some members."]],
      rule: "Both private and shared channels can have five members. Only a private channel requires each of them to belong to Finance."
    },
    refs: ["teamsChannels","privateChannels","sharedChannels"]
  },
  {
    id: "pri-least-privilege", skill: "principles", type: "single", card: "c-trust",
    stem: ["A help desk worker only resets passwords. Her manager wants to give her the Global Administrator role, so that she never has to ask for more access."],
    ask: "Which Zero Trust principle does this break?",
    options: [
      ["Verify explicitly","This is about checking signals, such as the user and the device, before you allow access. The problem here is how much access she gets."],
      ["Use least privilege access","This principle says to give only the access that the work needs. Global Administrator is far more than password resets."],
      ["Assume compromise (assume breach)","This is about limiting damage when an attacker is already inside. It is related, but the question describes giving out too much access."],
      ["Single sign-on","This isn't a Zero Trust principle. It lets a person sign in once and open many apps."]
    ],
    key: [1],
    read: {
      clues: [["only resets passwords","The task is small."],["Global Administrator role","The role is very large."]],
      rule: "Compare the size of the task with the size of the access. When the access is bigger, think of least privilege."
    },
    refs: ["zeroTrust","roles"]
  },
  {
    id: "pri-assume-compromise", skill: "principles", type: "single", card: "c-trust",
    stem: ["A company divides its network into small parts. If an attacker takes over one computer, the attacker can't easily reach the rest."],
    ask: "Which Zero Trust principle is the main reason for this design?",
    options: [
      ["Use least privilege access","This limits what a person or an app may do. It also reduces damage, but the question describes planning for an attacker who is already in."],
      ["Verify explicitly","This is about checking each request with signals such as identity and device. Dividing the network limits damage after a check has failed."],
      ["Assume compromise (assume breach)","You plan as if an attacker is already inside, and you limit how far the damage can spread. Older material calls it assume breach."],
      ["Trust the internal network","This is the old idea that Zero Trust replaces. Being inside the network isn't a reason for trust."]
    ],
    key: [2],
    read: {
      clues: [["If an attacker takes over one computer","The design starts from a successful attack."],["can't easily reach the rest","The aim is to limit the damage."]],
      rule: "Look at the moment in time. Checks happen before access. Limiting the spread matters after someone has got in."
    },
    refs: ["zeroTrust"]
  },
  {
    id: "pri-authorization", skill: "principles", type: "single", card: "c-prove-allow",
    stem: ["Omar signs in to Microsoft 365 with his password and his phone. The sign-in succeeds. When he opens the Payroll site, he sees an access denied message."],
    ask: "Which process stopped Omar?",
    options: [
      ["Authorization","Authorization decides what a known person may do. Microsoft 365 knows that this is Omar, but he has no permission for the site."],
      ["Authentication","Authentication proves who a person is. This step worked, because his sign-in succeeded."],
      ["Multifactor authentication","This is a stronger form of authentication. His phone was the second factor, and it worked."],
      ["Self-service password reset","This helps a person who forgot a password. Omar's password works."]
    ],
    key: [0],
    read: {
      clues: [["The sign-in succeeds","His identity is proved."],["access denied","He isn't allowed to open this site."]],
      rule: "Find the step that failed. If the sign-in worked, every sign-in answer is wrong."
    },
    refs: ["authn"]
  },
  {
    id: "pri-mfa-factors", skill: "principles", type: "single", card: "c-prove-allow",
    stem: ["Your company requires multifactor authentication. The two factors must be of different kinds."],
    ask: "Which sign-in meets the requirement?",
    options: [
      ["A password and the answer to a secret question","Both are something you know. An attacker who tricks the user could get both."],
      ["A password and a hardware security key","The password is something you know. The key is something you have. These are two different kinds."],
      ["A password and a second password","This is still only something you know, asked twice."],
      ["A longer password with symbols","A strong password is better than a weak one, but it is still one factor."]
    ],
    key: [1],
    read: {
      clues: [["two factors","One strong password isn't enough."],["different kinds","Choose from something you know, something you have, and something you are."]],
      rule: "Label each item as know, have, or are. Keep only the option that has two different labels."
    },
    refs: ["mfa"]
  },
  {
    id: "pri-safe-links", skill: "principles", type: "single", card: "c-defender-part",
    stem: ["An email passes all checks and reaches a user. An hour later, an attacker changes the website behind the link in the email. The user then selects the link."],
    ask: "Which feature checks the link at the moment when the user selects it?",
    options: [
      ["Safe Links","Safe Links checks web addresses at the time of the click, so it can react to a change after delivery."],
      ["Safe Attachments","This opens attached files in a safe test area before delivery. The danger here is a link, not a file."],
      ["Threat analytics","These are reports about attackers and new attack methods. They help the security team learn, but they don't stop a click."],
      ["Microsoft Secure Score","This measures your security settings and suggests improvements. It doesn't check a link."]
    ],
    key: [0],
    read: {
      clues: [["website behind the link","The threat is a link."],["at the moment when the user selects it","The check must happen at click time."]],
      rule: "Two features have similar names. Match the object: links or attachments."
    },
    refs: ["safeLinks","safeAttachments"]
  },
  {
    id: "pri-incident", skill: "principles", type: "single", card: "c-defender-part",
    stem: ["One attack causes an email alert, a device alert, and an identity alert. The security team wants to see the three alerts together as one story."],
    ask: "What does Microsoft Defender XDR create for this purpose?",
    options: [
      ["A secure score","This is a number that describes your security settings. It doesn't describe one attack."],
      ["An incident","An incident is a container for related alerts. It shows the whole attack in one place."],
      ["A sensitivity label","This marks and protects a file or an email. It has nothing to do with alerts."],
      ["A Conditional Access policy","This decides whether a sign-in is allowed. It doesn't collect alerts."]
    ],
    key: [1],
    read: {
      clues: [["three alerts together as one story","You need a container for alerts."]],
      rule: "Keep two words apart. An alert is one signal. An incident is a group of related alerts."
    },
    refs: ["incidents","xdr"]
  },
  {
    id: "sec-entra-id", skill: "security", type: "single", card: "c-access-rule",
    stem: ["A company wants one cloud service that stores user identities, checks sign-ins, and controls access to apps."],
    ask: "Which service should it use?",
    options: [
      ["Microsoft Entra ID","Entra ID is the identity service behind Microsoft 365. It holds users and groups and handles sign-in."],
      ["Microsoft Viva Insights","Viva Insights shows how people work and how they use Copilot. It doesn't check sign-ins."],
      ["Microsoft Purview","Purview protects and governs data, for example with labels and retention. It isn't where users sign in."],
      ["Microsoft Defender XDR","Defender finds and responds to attacks. It uses identity signals, but it isn't the directory of users."]
    ],
    key: [0],
    read: {
      clues: [["stores user identities","You need a directory of people."],["checks sign-ins","This is authentication."]],
      rule: "Give each product one word: Entra is identity, Purview is data, Defender is threats, and Viva Insights is work patterns."
    },
    refs: ["entra","authn"]
  },
  {
    id: "sec-ca-location", skill: "security", type: "single", card: "c-access-rule",
    stem: ["Staff can sign in with only a password in the office. When they are outside the office network, they must also use multifactor authentication."],
    ask: "What should you configure?",
    options: [
      ["Self-service password reset","This lets users change a forgotten password. It doesn't look at the location."],
      ["A Conditional Access policy","It works like an if-then rule. If the location is outside the office, then require multifactor authentication."],
      ["Privileged Identity Management","This controls when people can use powerful roles. The rule here is for the normal sign-in of all staff."],
      ["Security defaults","These apply Microsoft's basic sign-in protection. You can't write your own rule for a location. They fit a small company that wants simple protection for everyone."]
    ],
    key: [1],
    read: {
      clues: [["When they are outside the office network","There is a condition."],["must also use multifactor authentication","There is a requirement when the condition is true."]],
      rule: "When you can rewrite the requirement as if this, then that, think of Conditional Access."
    },
    refs: ["ca","mfa","defaults"]
  },
  {
    id: "sec-sso", skill: "security", type: "single", card: "c-access-rule",
    stem: ["Employees use twelve work apps. Each app has its own user name and password. People write the passwords on paper."],
    ask: "What is the main benefit of single sign-on (SSO) in this case?",
    options: [
      ["Employees no longer need multifactor authentication.","SSO and multifactor authentication work together. One strong sign-in can protect all the apps."],
      ["Employees can open the apps without any sign-in.","SSO doesn't remove the sign-in. People still prove who they are, but only once."],
      ["Employees get permission to use every app in the company.","SSO doesn't give permissions. People see only the apps that are assigned to them."],
      ["Employees sign in once and open all their assigned apps.","With one set of credentials there are fewer passwords to remember, reuse, or write down."]
    ],
    key: [3],
    read: {
      clues: [["Each app has its own user name and password","The problem is too many credentials."]],
      rule: "SSO changes how many times you sign in. It doesn't remove sign-in, and it doesn't add permissions."
    },
    refs: ["sso"]
  },
  {
    id: "sec-group-object", skill: "security", type: "single", card: "c-group-type",
    stem: ["You need one object that gives 30 people access to a SharePoint site. You must not create an email address, calendar or shared workspace."],
    ask: "What should you use?",
    options: [
      ["A distribution group","It sends email to a list of people. It isn't made for giving access."],
      ["A Microsoft 365 group","It can also give access, but it adds a mailbox, a calendar, and a workspace that nobody needs here."],
      ["Thirty separate permissions","It would work, but you would have to change each person by hand. A group is easier to manage."],
      ["A security group","Its purpose is to give access to resources. It has no mailbox or workspace."]
    ],
    key: [3],
    read: {
      clues: [["gives 30 people access","The purpose is access."],["must not create an email address","This removes the Microsoft 365 group."]],
      rule: "Ask what the group is for: access, email, or working together. Then choose the type that does only that job."
    },
    refs: ["groups","entraGroups"]
  },
  {
    id: "sec-signin-log", skill: "security", type: "single", card: "c-which-log",
    stem: ["Priya says that she couldn't sign in this morning. You want to see the error and find out which Conditional Access policy was applied."],
    ask: "Where should you look first?",
    options: [
      ["The Microsoft Entra sign-in logs","Each sign-in attempt has an entry. It shows the error and the Conditional Access policies that were applied."],
      ["Identity Secure Score","This shows how well your settings follow Microsoft's advice. It says nothing about one sign-in."],
      ["The Microsoft Entra audit logs","These record changes, such as a new user or a new group member. A failed sign-in isn't a change."],
      ["The Exchange admin center","This manages mailboxes and other mail objects. The problem happened before Priya reached her mailbox."]
    ],
    key: [0],
    read: {
      clues: [["couldn't sign in this morning","You need one past event."],["which Conditional Access policy was applied","This detail is stored with the sign-in."]],
      rule: "Sign-in logs answer who tried to get in. Audit logs answer who changed something."
    },
    refs: ["signIns","caTrouble","auditLogs"]
  },
  {
    id: "sec-what-if", skill: "security", type: "single", card: "c-which-log",
    stem: ["A manager will travel to another country next week. You want to know which Conditional Access policies will apply when she signs in from there.","You don't want to wait for a real sign-in."],
    ask: "Which tool should you use?",
    options: [
      ["Self-service password reset","This lets a user set a new password. It doesn't test a policy."],
      ["The What If tool","You choose the user, the app, and the conditions. The tool shows which policies would apply."],
      ["The sign-in logs","They show sign-ins that have already happened. They fit after she has traveled and has a problem."],
      ["The risky sign-ins report","It lists real sign-ins that look suspicious. There is no sign-in yet."]
    ],
    key: [1],
    read: {
      clues: [["next week","The sign-in hasn't happened."],["don't want to wait for a real sign-in","You need a simulation."]],
      rule: "Look at the time. Logs and reports are about the past. What If is about a sign-in that you imagine."
    },
    refs: ["whatIf","signIns"]
  },
  {
    id: "sec-id-score", skill: "security", type: "single", card: "c-scores",
    stem: ["Your Identity Secure Score is 62%. A colleague says that this means 62% of your users are safe."],
    ask: "What does the score really show?",
    options: [
      ["How many of your sign-ins used multifactor authentication","Multifactor authentication is one of the recommendations, but the score includes many others."],
      ["How closely your identity settings match Microsoft's recommendations","The score compares your settings with recommended actions. When you complete more actions, it goes up."],
      ["How likely it is that an attack on your tenant will fail","It isn't a probability. A high score means better settings, not a promise."],
      ["How many of your users have never had a risky sign-in","The score is about settings, not a count of people. Use the ID Protection reports to see risky users."]
    ],
    key: [1],
    read: {
      clues: [["Identity Secure Score","The word score points to a measurement of your setup."],["62% of your users are safe","This is the misunderstanding to correct."]],
      rule: "Reject every option that counts people or sign-ins. The score measures settings."
    },
    refs: ["idScore"]
  },
  {
    id: "sec-pim", skill: "security", type: "single", card: "c-temporary-admin",
    stem: ["An engineer needs the Exchange Administrator role for about one hour each month. The rest of the time, she shouldn't have it."],
    ask: "What should you use?",
    options: [
      ["Group-based licensing","This gives products to people. An admin role isn't a license."],
      ["A permanent role assignment","She would have the role all month for one hour of work. If someone stole her account, they would have the role too."],
      ["Single sign-on (SSO)","This reduces the number of sign-ins. It doesn't control when a role is active."],
      ["Privileged Identity Management (PIM)","The engineer can turn the role on when she needs it, for a limited time. This is called just-in-time access."]
    ],
    key: [3],
    read: {
      clues: [["about one hour each month","The need is short."],["she shouldn't have it","The role must go away between uses."]],
      rule: "Look for the option that has a time limit. The permanent assignment lets her do the work, but it breaks the second sentence."
    },
    refs: ["pim"]
  },
  {
    id: "sec-app-registration", skill: "security", type: "single", card: "c-app-two-pages",
    stem: ["Your developers are building a new app. It must use Microsoft Entra ID for sign-in. The app needs its own ID and credentials."],
    ask: "Where should you create the app's identity in the Microsoft Entra admin center?",
    options: [
      ["Enterprise applications","This page manages the apps that are used in your tenant, for example who can open them. It fits when you add a finished app from another company."],
      ["Conditional Access","This controls the conditions for a sign-in. You can use it later to protect the app."],
      ["App registrations","You register an app that your organization builds. The registration holds its ID, its credentials, and the permissions that it asks for."],
      ["Privileged Identity Management","This gives people temporary use of powerful roles. It doesn't create an app identity."]
    ],
    key: [2],
    read: {
      clues: [["developers are building a new app","The app is your own."],["its own ID and credentials","These are part of a registration."]],
      rule: "Ask whether you are defining an app or managing the use of one. Defining means App registrations."
    },
    refs: ["appObjects","appManagement"]
  },
  {
    id: "pur-dlp", skill: "purview", type: "single", card: "c-purview-tool",
    stem: ["Employees sometimes send credit card numbers to people outside the company by email. You need to detect these messages and block them before they leave."],
    ask: "Which Microsoft Purview solution should you use?",
    options: [
      ["Data Loss Prevention (DLP)","A DLP policy looks for sensitive information and can block the action, for example sending it outside."],
      ["Compliance Manager","This shows how well you meet regulations and suggests actions. It doesn't touch email."],
      ["Insider Risk Management","This looks for patterns of risky behavior by a user, such as copying many files before leaving. It doesn't check each message for card numbers and block it."],
      ["Data Lifecycle Management","This keeps or deletes content after a period of time. It doesn't stop a message from being sent."]
    ],
    key: [0],
    read: {
      clues: [["credit card numbers","A type of sensitive information."],["block them before they leave","You need an action at the moment of sharing."]],
      rule: "The word block is the strongest clue. The other tools keep, investigate, or measure."
    },
    refs: ["dlp"]
  },
  {
    id: "pur-label-encrypt", skill: "purview", type: "single", card: "c-label-stays",
    stem: ["A contract is marked Confidential. Only the legal team may open it. This protection must continue even if someone copies the file to a USB drive."],
    ask: "What should you apply to the contract?",
    options: [
      ["A sensitivity label with encryption","The label is saved in the file, and the encryption limits who can open it. Both stay with the file wherever it goes."],
      ["A retention label","This decides how long to keep the item. It doesn't limit who can open it, and it doesn't stay when the file leaves Microsoft 365."],
      ["A SharePoint permission on the library","This protects the file while it is in the library. A copy on a USB drive is no longer in the library."],
      ["A retention policy for the site","This keeps or deletes content in the site. It says nothing about who can read a file."]
    ],
    key: [0],
    read: {
      clues: [["Only the legal team may open it","You need to limit access."],["copies the file to a USB drive","The protection must travel with the file."]],
      rule: "Library permissions meet the first requirement but fail the second one. Ask what happens after the file leaves."
    },
    refs: ["labels","retention"]
  },
  {
    id: "pur-retention-policy", skill: "purview", type: "single", card: "c-keep-delete",
    stem: ["A law says that your company must keep all email for seven years. After seven years, the email must be deleted. Users shouldn't have to do anything."],
    ask: "What should you create?",
    options: [
      ["A DLP policy for Exchange email","This looks for sensitive information that people share. It doesn't keep or delete old mail."],
      ["A retention policy for Exchange mailboxes","One policy can cover all mailboxes. It can keep content for a set time and then delete it, with no work for users."],
      ["An eDiscovery hold on all mailboxes","A hold keeps data for a legal case until someone releases it. It has no set end date and doesn't delete the mail."],
      ["A sensitivity label for all email","This marks and protects content. It doesn't decide how long to keep it."]
    ],
    key: [1],
    read: {
      clues: [["keep all email for seven years","A fixed period for a whole location."],["must be deleted","A hold doesn't do this."],["Users shouldn't have to do anything","The rule must work by itself."]],
      rule: "A hold also keeps email, so it is tempting. Check both halves of the rule: keep, and then delete."
    },
    refs: ["dlm","retention"]
  },
  {
    id: "pur-retention-label", skill: "purview", type: "single", card: "c-keep-delete",
    stem: ["A retention policy keeps all files in a SharePoint site for three years. A few contracts in the same site must be kept for ten years. Legal staff will choose the contracts."],
    ask: "What should you use for the contracts?",
    options: [
      ["A retention label","A label works on one item. Legal staff can apply it to each contract, and the longer time wins."],
      ["A sensitivity label","This marks how sensitive a contract is. It doesn't change how long it is kept."],
      ["A DLP policy","This helps to stop unsafe sharing. It doesn't keep files."],
      ["A second retention policy for the site","It would keep every file in the site for ten years, not only the contracts."]
    ],
    key: [0],
    read: {
      clues: [["A few contracts in the same site","You need an exception for single items."],["Legal staff will choose","People must be able to apply it by hand."]],
      rule: "Policies cover places. Labels cover items. The word few tells you which one you need."
    },
    refs: ["dlm","retention"]
  },
  {
    id: "pur-sit", skill: "purview", type: "single", card: "c-classify",
    stem: ["You want Microsoft Purview to recognize bank account numbers in documents. The numbers always follow a known pattern."],
    ask: "Which type of classifier fits best?",
    options: [
      ["A compliance score","This is a number in Compliance Manager. It doesn't look inside documents."],
      ["A trainable classifier","It learns from many examples. It fits content without a fixed pattern, such as contracts."],
      ["A retention label","This says how long to keep an item. It can use a classifier, but it isn't one."],
      ["A sensitive information type","It finds content by pattern, such as the format of an account number. Microsoft provides many of them."]
    ],
    key: [3],
    read: {
      clues: [["always follow a known pattern","A rule can describe the data."]],
      rule: "Pattern means sensitive information type. Examples mean trainable classifier."
    },
    refs: ["classifiers","sit","trainable"]
  },
  {
    id: "pur-trainable", skill: "purview", type: "single", card: "c-classify",
    stem: ["You want to find job applications in SharePoint. They have many layouts and no common number or keyword. You have hundreds of examples."],
    ask: "Which type of classifier fits best?",
    options: [
      ["A sensitive information type","It needs a pattern, such as the format of a card number. These documents don't have one."],
      ["A trainable classifier","It learns what a kind of document looks like from examples. No fixed pattern is needed."],
      ["A DLP policy","This can act on content that has been classified. The question asks how to recognize the content."],
      ["A sensitivity label","This marks a document after you know what it is. It doesn't find the documents by itself."]
    ],
    key: [1],
    read: {
      clues: [["no common number or keyword","A pattern can't describe them."],["hundreds of examples","You have material for training."]],
      rule: "First remove the tools that act on content. Then choose between pattern and examples."
    },
    refs: ["classifiers","trainable","sit"]
  },
  {
    id: "pur-insider-risk", skill: "purview", type: "single", card: "c-person-message",
    stem: ["An employee has resigned. In her last week, she downloads far more files than usual and copies them to a USB drive. You want to detect this kind of behavior."],
    ask: "Which Microsoft Purview solution should you use?",
    options: [
      ["Communication Compliance","This checks messages for problems such as threats or harassment. The problem here is file activity, not words."],
      ["Insider Risk Management","It connects signals about a user over time. One of its templates is for data theft by departing users."],
      ["Data Lifecycle Management","This keeps and deletes content on a schedule. It doesn't look for risky people."],
      ["Compliance Manager","This measures how well your organization meets regulations. It doesn't watch the activity of one user."]
    ],
    key: [1],
    read: {
      clues: [["has resigned","The timing makes the activity risky."],["far more files than usual","The pattern matters, not one file."]],
      rule: "Ask what is being watched. Actions of a person mean Insider Risk Management. Words in a message mean Communication Compliance."
    },
    refs: ["irm","commCompliance"]
  },
  {
    id: "pur-comm-compliance", skill: "purview", type: "single", card: "c-person-message",
    stem: ["The HR department wants to find Teams messages that contain threats or harassment. Reviewers must be able to read the messages and act on them."],
    ask: "Which Microsoft Purview solution should you use?",
    options: [
      ["eDiscovery","This helps you search for content for an investigation or a legal case. It doesn't keep checking new messages against a policy."],
      ["Insider Risk Management","This looks for risky actions, such as unusual downloads. The question is about the words in messages."],
      ["Data Loss Prevention (DLP)","This looks for sensitive data that people share, such as card numbers. A threat isn't sensitive data."],
      ["Communication Compliance","It checks messages in places such as Teams and email against your policies. Reviewers can then act on the matches."]
    ],
    key: [3],
    read: {
      clues: [["threats or harassment","The problem is in the language."],["Reviewers must be able to read the messages and act","You need a review process."]],
      rule: "Several tools can look at Teams messages. Decide by what they look for: bad behavior in words, sensitive data, or evidence."
    },
    refs: ["commCompliance"]
  },
  {
    id: "dat-permissions", skill: "data", type: "single", card: "c-user-permissions",
    stem: ["Ana has a Microsoft 365 Copilot license. She asks Copilot about executive salaries. The salary file is on a SharePoint site that Ana can't open. She has no separate access to the file."],
    ask: "What will Copilot do with the file?",
    options: [
      ["It will use the file, because Copilot can read all sites.","Copilot doesn't have its own wider access. It works with the permissions of the person who asks."],
      ["It will ask the site owner for access for Ana.","Copilot doesn't request access. Ana can ask the owner herself."],
      ["It won't use the file, because Ana can't view it.","Copilot shows only content that the user already has permission to view."],
      ["It will give a summary but hide the file name.","A summary would still reveal the content. Copilot doesn't use content that Ana can't view."]
    ],
    key: [2],
    read: {
      clues: [["a SharePoint site that Ana can't open","She has no permission to view the file."]],
      rule: "Replace the word Copilot with the user's name. If Ana can't open the file, Copilot can't use it for Ana."
    },
    refs: ["privacy"]
  },
  {
    id: "dat-graph", skill: "data", type: "single", card: "c-ground",
    stem: ["A licensed user asks Copilot to prepare for her next meeting. The answer includes facts from her calendar, her email, and a file in OneDrive."],
    ask: "How did Copilot get this work data?",
    options: [
      ["Through Microsoft Graph","Graph is the way to the data in Microsoft 365, such as mail, calendars, chats, and files. Copilot uses it to add work context."],
      ["Through Microsoft Defender XDR","Defender protects against attacks. It doesn't prepare meeting facts."],
      ["Through the Bing search service","Bing gives Copilot information from the public web. It doesn't contain her email."],
      ["Through training on her mailbox","Copilot doesn't learn from her mailbox. It finds the data when she asks the question."]
    ],
    key: [0],
    read: {
      clues: [["her calendar, her email, and a file in OneDrive","All of this is work data in Microsoft 365."]],
      rule: "Separate the two sources. Work data comes through Microsoft Graph, and web data comes from Bing."
    },
    refs: ["privacy","graph"]
  },
  {
    id: "dat-training", skill: "data", type: "single", card: "c-ground",
    stem: ["A manager is worried that confidential prompts will be used to train the AI models behind Microsoft 365 Copilot. She thinks that other companies could then see the information."],
    ask: "What should you tell her?",
    options: [
      ["Prompts, responses, and Microsoft Graph data aren't used to train the foundation models.","Microsoft states this clearly for its commercial Copilot. The data stays covered by your Microsoft 365 agreements."],
      ["Prompts are used for training only after names are removed.","Microsoft says that the prompts aren't used for training these models. Removing names isn't part of the answer."],
      ["Prompts are used for training unless an admin turns this off.","There is no such setting to find. Prompts aren't used for this training at all."],
      ["Prompts aren't saved anywhere, so nobody can use them.","The first part is wrong. Prompts and responses are stored in Microsoft 365, and admins can search them and set retention."]
    ],
    key: [0],
    read: {
      clues: [["used to train the AI models","The question is about training, not about storage."]],
      rule: "Keep training and storage apart. The data is stored for your organization, but it doesn't train the models."
    },
    refs: ["privacy","edp"]
  },
  {
    id: "dat-extract", skill: "data", type: "single", card: "c-copilot-label",
    stem: ["A file has a sensitivity label that uses encryption. Ben can view the file, but the label doesn't let him copy content from it. In Microsoft Purview, this means that he has the VIEW right but not the EXTRACT right.","Ben asks Copilot to summarize the file."],
    ask: "What should you expect?",
    options: [
      ["Copilot won't summarize the file.","For encrypted content, Copilot needs both rights: VIEW and EXTRACT. A summary would take content out of the file."],
      ["Copilot will remove the label and then summarize it.","Copilot respects labels. It doesn't remove protection to answer a question."],
      ["Copilot will summarize it, because Ben can view it.","This is true for a file without encryption. Encryption adds a second check."],
      ["Copilot will send the file to Bing to summarize it.","Bing gets only a short search query for web information. It doesn't get your files."]
    ],
    key: [0],
    read: {
      clues: [["uses encryption","The label does more than show a name."],["VIEW right but not the EXTRACT right","One of the two rights is missing."]],
      rule: "Viewing is normally enough for Copilot. With encryption, check for the right to copy as well."
    },
    refs: ["copilotProtection","labels"]
  },
  {
    id: "dat-dlp-copilot", skill: "data", type: "single", card: "c-copilot-label",
    stem: ["Files with the label Highly Confidential must not be used in Copilot answers. This applies to everyone, even people who are allowed to open the files."],
    ask: "What should you create?",
    options: [
      ["A Conditional Access policy for Copilot","This controls who can sign in to an app and how. It doesn't choose between files."],
      ["A retention policy for Copilot","This keeps or deletes prompts and responses. It doesn't stop Copilot from using a file."],
      ["A DLP policy for the Copilot location","The policy can stop Copilot from using files and emails that have a chosen sensitivity label. People can still open the files."],
      ["A Copilot pay-as-you-go billing policy","This connects usage to a payment method. It doesn't protect content."]
    ],
    key: [2],
    read: {
      clues: [["with the label Highly Confidential","The rule depends on a label."],["even people who are allowed to open the files","Changing permissions isn't the answer."]],
      rule: "Ask what each policy looks at: labels, age, sign-in, or cost. Only one looks at labels and stops the use."
    },
    refs: ["dlpCopilot"]
  },
  {
    id: "dat-rai-fairness", skill: "data", type: "single", card: "c-responsible",
    stem: ["An AI tool helps to choose job candidates. A test shows that it gives lower scores to older people who have the same skills as younger people."],
    ask: "Which responsible AI principle is the main concern?",
    options: [
      ["Transparency","This is about helping people understand how the AI makes decisions. Even a clear explanation wouldn't make the scores equal."],
      ["Fairness","AI systems should treat people in similar situations in the same way. The skills are equal, but the scores aren't."],
      ["Privacy and security","This is about protecting personal data. The question doesn't describe a data leak."],
      ["Reliability and safety","This is about working as designed and handling unexpected situations. The tool runs, but it treats groups differently."]
    ],
    key: [1],
    read: {
      clues: [["lower scores to older people","One group is treated differently."],["same skills","There is no good reason for the difference."]],
      rule: "When similar people get different results, think of fairness first."
    },
    refs: ["responsibleAi"]
  },
  {
    id: "rsk-compliance-manager", skill: "risks", type: "single", card: "c-scores",
    stem: ["You need to see how well your organization meets a data protection regulation. You also want a list of recommended actions and a score that shows your progress."],
    ask: "Which Microsoft Purview tool should you open?",
    options: [
      ["Communication Compliance","This finds messages that break your rules. It has compliance in its name, but it is about messages."],
      ["Data explorer","This shows where sensitive and labeled items are. It doesn't give a score."],
      ["Compliance Manager","It has assessments for many regulations. It suggests improvement actions and shows a compliance score."],
      ["Activity explorer","This shows what people did with content, such as changing a label. It doesn't compare you with a regulation."]
    ],
    key: [2],
    read: {
      clues: [["meets a data protection regulation","You need an assessment."],["recommended actions and a score","These are the main parts of Compliance Manager."]],
      rule: "Don't decide by the word compliance. Two tools have it. Look for the score and the actions."
    },
    refs: ["complianceManager"]
  },
  {
    id: "rsk-data-explorer", skill: "risks", type: "single", card: "c-explorer",
    stem: ["You want to know which SharePoint files contain passport numbers and where the files are now."],
    ask: "Which Microsoft Purview tool should you use?",
    options: [
      ["Compliance Manager","This shows your progress toward a regulation. It doesn't list files."],
      ["Audit","This records what users and admins did. It isn't a list of files by content."],
      ["Data explorer","It lists items that contain sensitive information or have a label, and it shows their location."],
      ["Activity explorer","This shows actions, such as who changed a label last week. You asked where the files are, not what happened."]
    ],
    key: [2],
    read: {
      clues: [["which SharePoint files contain passport numbers","You are looking for content."],["where the files are now","You need a location, not a history."]],
      rule: "Data explorer answers what and where. Activity explorer answers who did what and when. Older pages call the first tool content explorer."
    },
    refs: ["dataExplorer","activityExplorer"]
  },
  {
    id: "rsk-activity-explorer", skill: "risks", type: "single", card: "c-explorer",
    stem: ["Several files lost their Confidential label last week. You need to see who removed the labels and when."],
    ask: "Which Microsoft Purview tool gives you this view of label activity?",
    options: [
      ["Activity explorer","It shows a history of actions on labeled content, including labels that were removed. It covers up to 30 days."],
      ["Data Lifecycle Management","This keeps or deletes content. It doesn't show who changed a label."],
      ["Compliance Manager","This shows improvement actions and a score. It doesn't record the actions of users."],
      ["Data explorer","This shows items as they are now. A file without a label doesn't tell you who removed it."]
    ],
    key: [0],
    read: {
      clues: [["who removed the labels and when","You need actions, people, and times."],["last week","The event is inside the 30-day view."]],
      rule: "The words who and when point to activity. The words what and where point to data."
    },
    refs: ["activityExplorer","dataExplorer"]
  },
  {
    id: "rsk-dlp-alert", skill: "risks", type: "single", card: "c-alert",
    stem: ["A DLP policy blocks an email and creates an alert. You need to find out what happened, who sent the email, and whether the match was correct."],
    ask: "Where should you start in the Microsoft Purview portal?",
    options: [
      ["The Policies page in Communication Compliance","This has rules about messages with bad language. The alert came from DLP."],
      ["The Alerts page in Data Loss Prevention","You can open the alert, see the user and the event, and record whether it was a true match or a false positive."],
      ["The improvement actions in Compliance Manager","These are tasks that improve your compliance score. They don't show one blocked email."],
      ["The retention policies in Data Lifecycle Management","These decide how long content is kept. They have nothing to do with the block."]
    ],
    key: [1],
    read: {
      clues: [["A DLP policy blocks an email and creates an alert","The alert belongs to DLP."],["whether the match was correct","You need to investigate, not change a rule yet."]],
      rule: "Go to the solution that created the alert. Investigate first, and tune the policy later if the match was wrong."
    },
    refs: ["dlpAlerts"]
  },
  {
    id: "rsk-irm-case", skill: "risks", type: "single", card: "c-person-message",
    stem: ["You review an alert in Insider Risk Management. The activity looks serious and needs a deeper investigation."],
    ask: "What should you do with the alert?",
    options: [
      ["Create a case from the alert.","A case brings together the user's activity, the files, and the notes for a deeper investigation."],
      ["Delete the policy that created the alert.","You would stop future detection, and the current problem would still be open."],
      ["Dismiss the alert.","This fits when the activity is harmless. Here it looks serious."],
      ["Remove the user's Copilot license.","Copilot isn't mentioned, and this wouldn't help you investigate."]
    ],
    key: [0],
    read: {
      clues: [["looks serious","This removes dismissing the alert."],["needs a deeper investigation","You need a place to collect the evidence."]],
      rule: "Remember the order: alert, then triage, then case, then action."
    },
    refs: ["irm"]
  },
  {
    id: "rsk-cc-notify", skill: "risks", type: "single", card: "c-person-message",
    stem: ["Communication Compliance finds a message with rude language. You decide that the user made a small mistake. You want to remind the user of the company rules and close the issue."],
    ask: "Which action fits best?",
    options: [
      ["Escalate to another reviewer.","This fits when you need another person's opinion. You have already decided."],
      ["Report the match as misclassified.","This is for a message that was found by mistake. This message really had rude language."],
      ["Notify the user.","You send a notice to the user as a warning. This also resolves the issue."],
      ["Turn off the policy.","The policy worked correctly. If you turn it off, you won't find the next message."]
    ],
    key: [2],
    read: {
      clues: [["a small mistake","A mild response is enough."],["remind the user of the company rules","The user must hear from you."]],
      rule: "First ask whether the match was correct. It was, so don't report a mistake. Then choose the action that reaches the user."
    },
    refs: ["commCompliance"]
  },
  {
    id: "rsk-dspm-ai", skill: "risks", type: "single", card: "c-purview-tool",
    stem: ["Your tenant still uses the classic AI security experience. You need one place to see how people use Copilot and other AI apps, and whether they put sensitive data in their prompts. You also want ready-made policies that you can turn on."],
    ask: "Which Microsoft Purview solution should you open?",
    options: [
      ["Data Lifecycle Management","This can keep or delete AI prompts, but it doesn't give an overview of AI use."],
      ["Compliance Manager","This compares you with regulations, including AI regulations. It doesn't show the prompts that contain sensitive data."],
      ["Records management","This handles important business records. It isn't about AI activity."],
      ["Data Security Posture Management (DSPM) for AI","It gives insight into AI activity, recommends policies, and checks for oversharing. Its features are now part of the newer DSPM solution."]
    ],
    key: [3],
    read: {
      clues: [["how people use Copilot and other AI apps","The focus is AI activity."],["ready-made policies","DSPM for AI offers these with one selection."]],
      rule: "Several tools can work with AI data. Choose the one that is the overview for AI, not a tool for one task."
    },
    refs: ["dspmAi","dspm"]
  },
  {
    id: "rsk-content-search", skill: "risks", type: "single", card: "c-search-case",
    stem: ["The legal department asks for all emails and SharePoint files that contain the words Project Falcon. You need to search mailboxes and sites, and then export the results."],
    ask: "What should you use in the Microsoft Purview portal?",
    options: [
      ["Data explorer","This groups items by sensitive information and labels. It isn't made for a phrase search and export for the legal team."],
      ["Audit search","This finds actions, such as who opened a file. It doesn't return the emails and files that contain a phrase."],
      ["Content search in eDiscovery","It searches mailboxes and sites with keywords, and you can export what it finds."],
      ["Activity explorer","This shows actions on labeled content. It doesn't search the text of all emails."]
    ],
    key: [2],
    read: {
      clues: [["contain the words Project Falcon","You need to search content by keyword."],["export the results","The legal team needs the items themselves."]],
      rule: "Decide whether you need the content or the actions. Content by keyword means eDiscovery search."
    },
    refs: ["ediscovery","ediscoverySearch"]
  },
  {
    id: "shr-dag", skill: "sharing", type: "single", card: "c-find-overshare",
    stem: ["Before you turn on Copilot, you want a list of SharePoint sites that might be shared too widely, for example with everyone in the company."],
    ask: "What should you run in the SharePoint admin center?",
    options: [
      ["Restricted access control","This limits who can open a site. It fits after you have found the site with the problem."],
      ["A site attestation policy","This asks site owners to confirm that a site is still needed and correct. It doesn't give you a list of widely shared sites."],
      ["A data access governance report","These reports find sites with wide access, many sharing links, or content shared with everyone."],
      ["An inactive site policy","This finds sites that nobody uses. An unused site isn't always overshared."]
    ],
    key: [2],
    read: {
      clues: [["you want a list of SharePoint sites","You need a report, not a restriction."],["shared too widely","The report must be about access."]],
      rule: "Finding comes before fixing. Remove the options that fix or ask, and keep the one that finds."
    },
    refs: ["dag"]
  },
  {
    id: "shr-rac", skill: "sharing", type: "single", card: "c-hide-block",
    stem: ["Old sharing links give many people access to a SharePoint site. Only the members of the Deals group must be able to open the site. The old links must stop working for everyone else."],
    ask: "Which SharePoint Advanced Management feature should you use?",
    options: [
      ["Data access governance reports","These help you find overshared sites. A report doesn't block anyone."],
      ["Site access review","This asks the site owner to check the access. It fits when the owner should decide, but it doesn't block people itself."],
      ["Restricted access control","Only people in the chosen group can open the site. Other people are blocked, even if they have an old permission or link."],
      ["Restricted Content Discovery","This hides the site's content from Copilot and company-wide search. People with a link could still open the site."]
    ],
    key: [2],
    read: {
      clues: [["Only the members of the Deals group","Access must be limited to a group."],["old links must stop working","Hiding the site isn't enough."]],
      rule: "Two features start with the word Restricted. Ask whether people must be blocked or the content must only be harder to find."
    },
    refs: ["rac","rcd"]
  },
  {
    id: "shr-rcd", skill: "sharing", type: "single", card: "c-hide-block",
    stem: ["You are checking the permissions of an HR site. Until you finish, limit discovery: the site shouldn't appear in Copilot answers based on organization-wide search.","People who work in the site must keep their access."],
    ask: "Which feature should you use?",
    options: [
      ["A retention policy","This keeps or deletes content. It has no effect on search."],
      ["Restricted access control","This blocks everyone outside a chosen group. The question asks you to hide content, not to change who can open the site."],
      ["Deleting the sharing links","This could remove access that people need, and Copilot would still use the content for people with permission."],
      ["Restricted Content Discovery","It keeps the site's content out of Copilot and company-wide search. Permissions don't change, so people can still work."]
    ],
    key: [3],
    read: {
      clues: [["shouldn't appear in Copilot answers","The aim is to make the content harder to find."],["must keep their access","Permissions must stay the same."]],
      rule: "Discovery means finding. Access means opening. The question limits finding only."
    },
    refs: ["rcd","rac"]
  },
  {
    id: "shr-review", skill: "sharing", type: "single", card: "c-find-overshare",
    stem: ["A report shows 20 overshared sites. You don't know which people really need access. The site owners know."],
    ask: "What should you do from the report?",
    options: [
      ["Assign the owners the Global Administrator role.","Owners can already manage their own sites. This role gives them far too much."],
      ["Remove all permissions from the 20 sites.","This would stop the oversharing, but it would also stop the work of people who need the sites."],
      ["Run the same report again next week.","You would see the same problem again. Nobody would have fixed it."],
      ["Start a site access review.","The owner of each site gets an email and checks the access. The people who know the content make the decision."]
    ],
    key: [3],
    read: {
      clues: [["The site owners know","The decision belongs to the owners."],["from the report","The review starts from the data access governance report."]],
      rule: "Look for the option that lets the right people decide without breaking anything first."
    },
    refs: ["siteReview","dag"]
  },
  {
    id: "shr-inactive", skill: "sharing", type: "single", card: "c-find-overshare",
    stem: ["Your company has hundreds of SharePoint sites that nobody has used for a year. You want the owners to get an automatic email that asks whether they still need the site."],
    ask: "What should you create?",
    options: [
      ["An inactive site policy","It finds sites without activity for a period that you choose, and it notifies the owners."],
      ["A data access governance report","This shows who can reach a site. It doesn't look for unused sites or send this email."],
      ["A sensitivity label for sites","This sets protection, such as privacy and sharing. It doesn't check whether a site is used."],
      ["A site ownership policy","This checks that a site has enough owners. It is close, but these sites have owners. The problem is that nobody uses them."]
    ],
    key: [0],
    read: {
      clues: [["nobody has used for a year","The problem is no activity."],["automatic email","You need a policy that runs by itself."]],
      rule: "Three site policies sound alike. Inactive means unused, ownership means too few owners, and attestation means regular confirmation."
    },
    refs: ["siteLifecycle"]
  },
  {
    id: "fea-license-difference", skill: "features", type: "single", card: "c-license-meter",
    stem: ["A user has Copilot Chat but no Microsoft 365 Copilot license. She wants work-wide chat without opening files, supplying email or using a metered agent. Work grounding is enabled for licensed users."],
    ask: "What would let Copilot use her emails, files, and meetings when she asks a question?",
    options: [
      ["A larger mailbox","The size of her mailbox isn't the problem. Copilot Chat isn't connected to her work data."],
      ["A Copilot billing budget","A budget sends messages about spending. It doesn't give access to any data."],
      ["The Global Administrator role","An admin role changes what she can manage. It doesn't connect Copilot to her email."],
      ["A Microsoft 365 Copilot license","The license connects Copilot to work data through Microsoft Graph. It also gives the full experience in apps such as Word."]
    ],
    key: [3],
    read: {
      clues: [["no Microsoft 365 Copilot license","She has the basic, web-based chat."],["emails, files, and meetings","This is work data."]],
      rule: "Ask where the answer is. Public web information works in Copilot Chat. Work data normally needs the license."
    },
    refs: ["copilotOverview"]
  },
  {
    id: "fea-pay-as-you-go", skill: "features", type: "single", card: "c-license-meter",
    stem: ["Three hundred factory workers don't have Copilot licenses. Each of them will ask a work-data agent a question about twice a month. You want to pay only for what they use."],
    ask: "Which payment model fits best?",
    options: [
      ["Copilot pay-as-you-go","Usage is billed to an Azure subscription. People who use the agent rarely cost little."],
      ["A Copilot license for each worker","This is a fixed price for each person. It fits people who use Copilot every day in many apps."],
      ["A Microsoft 365 trial subscription","A trial ends after a set time. It isn't a way to pay for a permanent service."],
      ["Copilot Chat with no billing setup","Chat with web data is included, but agents that use work data need a license or pay-as-you-go."]
    ],
    key: [0],
    read: {
      clues: [["about twice a month","The usage is very low."],["pay only for what they use","The cost must follow the usage."],["work-data agent","This isn't free for users without a license."]],
      rule: "Compare how often people use it. Daily use fits a fixed license. Rare use fits a meter."
    },
    refs: ["payg","agentsChat"]
  },
  {
    id: "fea-sharepoint-agent-access", skill: "features", type: "multi", card: "c-license-meter",
    stem: ["You want an employee to use an agent in SharePoint. She already has permission to the site and agent. All requirements except licensing or billing are met."],
    ask: "Which two options can each make the agent available to her?",
    options: [
      ["Add her to the Owners group of the site.","Owners can manage the site, but they still need a license or billing for the agent."],
      ["Give her a larger OneDrive storage limit.","Storage has nothing to do with the use of agents."],
      ["Include her in pay-as-you-go billing for SharePoint agents.","People without a license can use the agents when a billing policy covers them."],
      ["Make her a SharePoint Administrator.","This role manages the SharePoint service. It doesn't pay for or license the use of agents."],
      ["Assign her a Microsoft 365 Copilot license.","This covers using the SharePoint agent when the other access requirements are met."]
    ],
    key: [2,4],
    read: {
      clues: [["She already has permission to the site","Permission isn't the missing part."],["two options can each","Each answer works alone."]],
      rule: "Permission decides what she can see. A license or a meter decides whether she can use the agent. The question is about the second part."
    },
    refs: ["spAgents","payg"]
  },
  {
    id: "fea-web-search", skill: "features", type: "single", card: "c-ground",
    stem: ["Your company doesn't want Copilot to use information from the public web. Copilot should still use work data."],
    ask: "What should you configure?",
    options: [
      ["The Copilot image generation setting","This controls whether Copilot can make pictures. It doesn't affect web search."],
      ["A smaller number of Copilot licenses","People without a license would lose work data, and Copilot Chat could still use the web. This is the opposite of what you need."],
      ["The Allow web search in Copilot policy","You set this in Cloud Policy. When web search is off, Copilot doesn't send queries to Bing, but it still uses work data."],
      ["A restricted access control policy","This limits who can open a SharePoint site. The source to remove here is the web."]
    ],
    key: [2],
    read: {
      clues: [["information from the public web","Web search is the feature to turn off."],["should still use work data","Copilot itself must stay on."]],
      rule: "Turn off only the feature in the question. Options that remove Copilot or limit a site go too far or miss the point."
    },
    refs: ["webSearch","copilotSettings"]
  },
  {
    id: "fea-researcher", skill: "features", type: "single", card: "c-which-agent",
    stem: ["A manager needs a detailed, multi-step research report about entering a new market. The report must combine information from the web with company files and emails. It must show its sources."],
    ask: "Which option fits best?",
    options: [
      ["Standard Copilot chat","This is made for quick answers and short tasks. It can start the work, but it isn't designed for a deep report."],
      ["Copilot in Outlook","This helps with email, for example with a summary of a thread. The report needs many more sources."],
      ["Researcher","It works through a complex question in several steps. It uses the web and work content and writes a structured report with sources."],
      ["Analyst","This is for data, such as finding trends in a spreadsheet. The task here is to read and combine many texts."]
    ],
    key: [2],
    read: {
      clues: [["combine information from the web with company files and emails","There are many sources."],["must show its sources","You need a report with citations."]],
      rule: "Ask what goes in and what comes out. Many documents in and a report out means Researcher."
    },
    refs: ["researcher"]
  },
  {
    id: "fea-analyst", skill: "features", type: "single", card: "c-which-agent",
    stem: ["A shop owner has an Excel file and two CSV files with sales numbers. She wants to find trends and unusual values and see them in charts. She isn't a data expert."],
    ask: "Which option fits best?",
    options: [
      ["Researcher","This reads many sources and writes a report with citations. The main work here is calculation."],
      ["Analyst","It works with data files. It can calculate statistics, find trends and outliers, and show charts."],
      ["An agent for HR questions","This would answer questions about company rules. It isn't made for sales numbers."],
      ["The Copilot usage report","This shows how people use Copilot. It has nothing to do with sales."]
    ],
    key: [1],
    read: {
      clues: [["Excel file and two CSV files","The input is structured data."],["trends and unusual values","This is data analysis."]],
      rule: "Numbers in rows and columns point to Analyst. Documents and web pages point to Researcher."
    },
    refs: ["analyst","researcher"]
  },
  {
    id: "fea-custom-agent", skill: "features", type: "single", card: "c-which-agent",
    stem: ["New employees ask the same questions about company rules every week. You want a helper that has the approved policy files as knowledge, has its own instructions, and can be shared with all new staff."],
    ask: "Which option fits best?",
    options: [
      ["Analyst","This finds trends in data files. Company rules aren't data to calculate."],
      ["Researcher","This is for a deep question that needs many sources. It isn't limited to your policy files for all new staff."],
      ["A saved Copilot prompt","A prompt saves typing, but it doesn't limit the knowledge or give new staff a ready helper."],
      ["A custom agent","You give it instructions and chosen knowledge, and then you share it. Staff can reuse this setup without writing a new prompt each time."]
    ],
    key: [3],
    read: {
      clues: [["same questions","The task repeats."],["approved policy files as knowledge","The knowledge must be chosen."],["shared with all new staff","Many people will use it."]],
      rule: "Build an agent when the task repeats, the knowledge is fixed, and other people need it too. Use the built-in tools for one-time work."
    },
    refs: ["agentsOverview","agentBuilder"]
  },
  {
    id: "fea-standard-chat", skill: "features", type: "single", card: "c-which-agent",
    stem: ["A user wants a short summary of one long email so that she can reply in the next two minutes."],
    ask: "Which option fits best?",
    options: [
      ["Researcher","It takes more time because it reads many sources and writes a full report. That is too much for one email."],
      ["Standard Copilot chat","It is made for speed and for small tasks, such as a summary or a short reply."],
      ["A new custom agent","You would spend longer building it than writing the reply. It fits a task that many people repeat."],
      ["Analyst","It works with data files. An email isn't a table of numbers."]
    ],
    key: [1],
    read: {
      clues: [["short summary of one long email","The task is small and has one source."],["in the next two minutes","Speed matters."]],
      rule: "Use the simplest tool that does the job. Choose the special tools only when the task needs depth, data, or repetition."
    },
    refs: ["researcher"]
  },
  {
    id: "cop-assign-license", skill: "copilot", type: "single", card: "c-service-plan",
    stem: ["You bought 50 Copilot licenses. An admin must assign them to users. The admin should have as few permissions as possible."],
    ask: "Which role should you give the admin?",
    options: [
      ["Global Reader","This role can look at settings but can't change them, so it can't assign a license."],
      ["License Administrator","This role can assign and remove licenses for users and groups. It can't buy products or create users."],
      ["Exchange Administrator","This role manages mailboxes and mail settings. It doesn't assign licenses."],
      ["Global Administrator","This role can assign licenses, but it can also change almost everything else."]
    ],
    key: [1],
    read: {
      clues: [["assign them to users","The role must be able to change license assignments."],["as few permissions as possible","Choose the smallest role that works."]],
      rule: "First remove the roles that can't do the task. Then choose the smallest role that is left."
    },
    refs: ["assign","entraRoles"]
  },
  {
    id: "cop-connect-policy", skill: "copilot", type: "single", card: "c-billing",
    stem: ["You create a pay-as-you-go billing policy and add a group of users to it. The users still can't use pay-as-you-go agents in Copilot Chat."],
    ask: "Which step is missing?",
    options: [
      ["Create the same billing policy a second time.","A second policy would have the same problem. It wouldn't be connected either."],
      ["Connect the billing policy to Microsoft 365 Copilot Chat.","The setup has two parts: create the policy, and then connect it to a service. Without the second part, nothing is turned on."],
      ["Assign a Copilot license to each user in the group.","Pay-as-you-go is for people without a license. If they all had one, you wouldn't need this policy."],
      ["Set a higher budget amount in the billing policy.","A budget only sends messages about spending. It doesn't turn the service on or off."]
    ],
    key: [1],
    read: {
      clues: [["create a pay-as-you-go billing policy","The first part is done."],["still can't use","The policy has no effect yet."]],
      rule: "Think of a power cable. The policy is the cable, and the service is the machine. It works only after you connect them."
    },
    refs: ["payg","paygSetup"]
  },
  {
    id: "cop-budget", skill: "copilot", type: "single", card: "c-billing",
    stem: ["You add a budget of $500 a month to a Copilot Chat pay-as-you-go billing policy and configure an email alert at 100%. In the third week, the spending reaches $500."],
    ask: "What happens next?",
    options: [
      ["Copilot licenses are assigned to the users.","A budget never assigns licenses. You would do that as a separate decision."],
      ["Users are asked to pay for more usage themselves.","The cost goes to the Azure subscription of the organization, not to users."],
      ["Usage stops for all users until the next month.","This is what many people expect, but the budget isn't enforced. To stop usage, you disconnect the billing policy."],
      ["Usage continues, and the budget sends email notifications.","The budget is a warning. It tells you about the spending but doesn't stop the service."]
    ],
    key: [3],
    read: {
      clues: [["a budget","In this service, a budget is for notifications."],["reaches $500","Ask whether the limit is enforced."]],
      rule: "Don't trust the everyday meaning of the word budget. Here it informs you, but it doesn't stop anything."
    },
    refs: ["paygSetup"]
  },
  {
    id: "cop-usage-report", skill: "copilot", type: "single", card: "c-report-level",
    stem: ["You assigned Copilot licenses two months ago. You want to know how many licensed people have used Copilot and in which apps."],
    ask: "Which report should you open in the Microsoft 365 admin center?",
    options: [
      ["The Identity Secure Score","This is about security settings, and it is in the Microsoft Entra admin center."],
      ["The Copilot usage report","It shows enabled users, active users, and use in each app."],
      ["The Copilot readiness report","This helps you before the rollout, for example to find people who could get a license."],
      ["The Exchange mailbox report","This is about email. It doesn't show the use of Copilot."]
    ],
    key: [1],
    read: {
      clues: [["two months ago","The rollout has already happened."],["have used Copilot and in which apps","This is about usage."]],
      rule: "Readiness is before, and usage is after. The time in the question decides."
    },
    refs: ["usageReport","readiness"]
  },
  {
    id: "cop-readiness", skill: "copilot", type: "single", card: "c-report-level",
    stem: ["Your company is planning to buy Copilot. You want to see which users meet the license and app requirements, so that you can choose the first group."],
    ask: "Which report should you use?",
    options: [
      ["The Copilot readiness report","It shows who is eligible and how much people use the apps that work with Copilot."],
      ["The Copilot audit records","These show Copilot actions that have already happened. They don't show who is ready."],
      ["The Copilot usage report","This shows what people do after they have Copilot. There is no usage yet."],
      ["The Copilot page in Cost Management","This shows spending. Nothing has been bought or used."]
    ],
    key: [0],
    read: {
      clues: [["planning to buy","The rollout hasn't started."],["meet the license and app requirements","This is the meaning of readiness."]],
      rule: "Three options need past activity. Before the rollout, there isn't any."
    },
    refs: ["readiness","copilotReports"]
  },
  {
    id: "cop-schedule-prompt", skill: "copilot", type: "single", card: "c-prompt-owner",
    stem: ["Every Friday at 4 PM, a licensed user asks Copilot for a summary of her meetings and open tasks. She wants this to happen without typing the prompt each time."],
    ask: "What should she do?",
    options: [
      ["Share the prompt with her team.","This helps other people use it. It doesn't run it for her."],
      ["Save the prompt.","She could find it quickly, but she would still have to run it every Friday."],
      ["Schedule the prompt.","Copilot then runs it at the chosen time and puts the answer in a chat. Microsoft now also calls this a scheduled task."],
      ["Ask an admin to pin the prompt.","A pinned prompt is shown to users as a suggestion. It doesn't run by itself."]
    ],
    key: [2],
    read: {
      clues: [["Every Friday at 4 PM","There is a fixed time."],["without typing the prompt each time","It must run by itself."]],
      rule: "Saving, sharing, and pinning make a prompt easier to find. Only scheduling runs it."
    },
    refs: ["schedule","promptGallery"]
  },
  {
    id: "agt-user-access", skill: "agents", type: "single", card: "c-approve-agent",
    stem: ["During a pilot, only the members of a group named Pilot should be able to use agents in Copilot. Nobody else should be able to use them."],
    ask: "Which setting should you change in the Microsoft 365 admin center?",
    options: [
      ["Release preferences in the org settings","This controls who sees new Microsoft 365 features first. It isn't a control for agents."],
      ["Sharing in the agent settings","This controls who can share agents with the whole organization. It doesn't decide who can use agents."],
      ["User access in the agent settings","Choose specific users or groups and select Pilot. People outside the group can't use agents."],
      ["Copilot image generation in the Copilot settings","This turns the making of pictures on or off. It has nothing to do with agents."]
    ],
    key: [2],
    read: {
      clues: [["only the members of a group named Pilot","You need a choice of specific groups."],["able to use agents","The question is about using, not sharing."]],
      rule: "User access and Sharing are next to each other in the settings. One is about using agents, and the other is about passing them on."
    },
    refs: ["agentSettings"]
  },
  {
    id: "agt-agent-builder", skill: "agents", type: "single", card: "c-build-tool",
    stem: ["A team leader wants to make a simple agent that answers questions from a few SharePoint files. She wants to build it directly in Copilot Chat without opening a separate studio. She will use the agent with her own team inside Copilot."],
    ask: "Which tool should she start with?",
    options: [
      ["The Power Platform admin center","This is where admins manage and monitor resources. It isn't a tool for creating an agent."],
      ["Microsoft Graph Data Connect","This moves large amounts of data to Azure for developers. It doesn't create an agent."],
      ["Agent Builder in Microsoft 365 Copilot","She describes the agent in everyday language, adds the files as knowledge, and shares it."],
      ["Copilot Studio","This also works, but it is for more complex needs, such as workflows, connections to other systems, or a public website."]
    ],
    key: [2],
    read: {
      clues: [["simple agent","No special functions are needed."],["a few SharePoint files","This kind of knowledge is supported."],["her own team inside Copilot","No public channel is needed."]],
      rule: "Start with the simple tool. Move to Copilot Studio only when the question names something that the simple tool can't do."
    },
    refs: ["agentBuilder","agentCompare"]
  },
  {
    id: "agt-copilot-studio", skill: "agents", type: "single", card: "c-build-tool",
    stem: ["You need an agent on your public website. Customers will ask about orders. The agent must look up each order in an external system and start a workflow."],
    ask: "Which tool should you use?",
    options: [
      ["The agent registry","This is a list where admins manage existing agents. You can't build an agent there."],
      ["Agent Builder in Microsoft 365 Copilot","Its agents are for people in your organization, and it can't add actions for external services."],
      ["Researcher","This is a ready-made agent for deep research. You can't put it on your website for customers."],
      ["Copilot Studio","It supports external channels, connections to other systems, and workflows."]
    ],
    key: [3],
    read: {
      clues: [["public website","The users are outside your organization."],["external system and start a workflow","The agent must act, not only answer."]],
      rule: "Look for one of three signs: outside users, outside systems, or a workflow. Any of them points to Copilot Studio."
    },
    refs: ["agentCompare","copilotStudio"]
  },
  {
    id: "agt-approve", skill: "agents", type: "single", card: "c-approve-agent",
    stem: ["A maker submits an agent so that everyone in the company can find it in the store. You are an AI Administrator."],
    ask: "What should you do before people can install it?",
    options: [
      ["Wait 30 days for automatic approval.","An agent isn't approved by waiting. An admin must publish or reject it."],
      ["Assign a Copilot Studio license to every user.","This isn't the approval step. The agent is waiting for an admin to review it."],
      ["Ask the maker to share it with each person.","The store exists so that people don't have to share an agent one by one."],
      ["Review the request and publish the agent to the store.","You check details such as its data and permissions. Then you publish it and choose who can install it."]
    ],
    key: [3],
    read: {
      clues: [["submits an agent","There is now a request."],["everyone in the company","Publishing to the whole organization needs approval."]],
      rule: "Sharing is something that a maker can do. Publishing to the store needs an admin."
    },
    refs: ["agentRequests"]
  },
  {
    id: "agt-ownerless", skill: "agents", type: "single", card: "c-operations",
    stem: ["An employee created a useful agent with Agent Builder. He has left the company, and his account is deleted. His team still uses the agent every day, and somebody must keep it up to date."],
    ask: "What should you do in the Microsoft 365 admin center?",
    options: [
      ["Delete the agent.","The team would lose a tool that it uses every day."],
      ["Block the agent.","Nobody could use it. This fits an agent that is unsafe or that nobody needs."],
      ["Reject the agent submission.","This is for a new request that is waiting for approval. This agent is already in use."],
      ["Assign a new owner to the agent.","The new owner can edit and manage it, and the team can keep using it."]
    ],
    key: [3],
    read: {
      clues: [["has left the company","The agent has no owner."],["still uses the agent every day","The agent must stay available."],["keep it up to date","Somebody needs the right to edit it."]],
      rule: "Remove every action that stops the agent. The team needs it, so only the owner should change."
    },
    refs: ["agentActions","agentRegistry"]
  },
  {
    id: "agt-block", skill: "agents", type: "single", card: "c-approve-agent",
    stem: ["You find a shared Agent Builder agent that might show confidential data. You must stop everyone from using it now without deleting it. You will check it later, and you might allow it again."],
    ask: "Which action should you choose?",
    options: [
      ["Delete the agent permanently.","This also stops its use, but you couldn't allow it again."],
      ["Block the agent.","Nobody in the organization can use a blocked agent. You can unblock it after your check."],
      ["Pin the agent for all users.","This makes the agent easier to find, which is the opposite of what you need."],
      ["Assign a new owner to the agent.","People could still use it while the new owner looks at it."]
    ],
    key: [1],
    read: {
      clues: [["stop everyone from using it now","The effect must be immediate and for all users."],["might allow it again","You must be able to undo it."]],
      rule: "Two options stop the use. The word again removes the one that you can't undo."
    },
    refs: ["agentActions"]
  },
  {
    id: "agt-monitor-ppac", skill: "agents", type: "single", card: "c-operations",
    stem: ["Your makers build agents in Copilot Studio. You want to see how often the agents complete their sessions successfully. The information must cover the health of the agents, not the use of Copilot in Word or Excel."],
    ask: "Where should you look?",
    options: [
      ["The sign-in logs in the Microsoft Entra admin center","These show sign-ins. They don't show whether an agent solved the user's problem."],
      ["The Monitor area of the Power Platform admin center","It shows health information for Copilot Studio agents, such as the session success rate."],
      ["The Copilot usage report in the Microsoft 365 admin center","This shows how people use Copilot in apps such as Word. The question excludes this."],
      ["The data access governance reports in the SharePoint admin center","These show how widely sites are shared. They have no session information."]
    ],
    key: [1],
    read: {
      clues: [["build agents in Copilot Studio","Copilot Studio is part of Power Platform."],["complete their sessions successfully","This is operational health."]],
      rule: "Use the tool that built the agent as your clue. Copilot Studio agents are monitored in the Power Platform admin center."
    },
    refs: ["ppacMonitor","usageReport"]
  }
];

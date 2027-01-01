"use strict";

/* From the AB-900 study guide, skills measured as of October 14, 2026. Weights are Microsoft's. */
const domains = [
  "Identify the core features and objects of Microsoft 365 services",
  "Understand data protection and governance tasks for Microsoft 365 and Copilot",
  "Perform basic administrative tasks for Copilot and agents"
];
const weights = ["30–35%", "35–40%", "25–30%"];

/* Keys are used in saved filters and in every data file. Never rename one. */
const skills = {
  objects: [0, "Core objects of Microsoft 365 services"],
  principles: [0, "Microsoft 365 security principles"],
  security: [0, "Core security features of Microsoft 365"],
  purview: [1, "Microsoft Purview"],
  data: [1, "Data security implications of Copilot"],
  risks: [1, "Data protection and governance risks"],
  sharing: [1, "Oversharing in SharePoint"],
  features: [2, "Features of Copilot and agents"],
  copilot: [2, "Administrative tasks for Copilot"],
  agents: [2, "Administrative tasks for agents"]
};

/*
  Group Assignment: CIT2011 - Web Programming
  Chosen School: St. Theresa Preparatory School (61 1/2 Deanery Road, Kingston 3, Jamaica)
  Module: Authentication & State Database Manager (Student 2)
  Group Members:

  Shanice Dubidad - 2404838 - Lab time Thursday @1-3
  Cardia Brady - 2401424 - Lab time: Thursday @ 1-3
  Javel Linton - 2505276 -  Lab time: Thursday @ 1-3
  Javarie Williams - 2106846 -  Lab time: Thursday @ 1-3
  Jayden Smith - 2508195  -  Lab time: Thursday @ 1-3

*/
const PERMISSIONS = {
    admin: ["dashboard", "manage_users", "student_registry", "financial_ledger", "view_reports", "settings"],
    teacher: ["dashboard", "enter_grades", "report_cards", "view_reports"],
    viewer: ["dashboard", "universal_search", "view_reports"]
};

export function hasPermission(role, permission) {
    return PERMISSIONS[role]?.includes(permission) ?? false;
}

export function getPermissions(role) {
    return [...(PERMISSIONS[role] ?? [])];
}

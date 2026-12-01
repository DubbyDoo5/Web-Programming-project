/*
  Group Assignment: CIT2011 - Web Programming
  Chosen School: St. Theresa Preparatory School (61 1/2 Deanery Road, Kingston 3, Jamaica)
  Module: Authentication & State Database Manager (Student 2)
  Group Members:
  1. Cardia Brady - 2401424 - Lab Time: Thursday @ 1-3
  2. [Member 2 Name] - [ID#] - [Lab Day/Time]
  3. [Member 3 Name] - [ID#] - [Lab Day/Time]
  4. [Member 4 Name] - [ID#] - [Lab Day/Time]
  5. [Member 5 Name] - [ID#] - [Lab Day/Time]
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

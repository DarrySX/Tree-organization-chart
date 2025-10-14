import type { Employee } from "@/types/employee"

// Convert hierarchical data to flat map for quick lookups
export function buildEmployeeMap(root: Employee): Map<number, Employee> {
  const map = new Map<number, Employee>()

  function traverse(employee: Employee) {
    map.set(employee.id, employee)
    employee.children?.forEach(traverse)
  }

  traverse(root)
  return map
}

// Find an employee by ID in the tree
export function findEmployeeById(root: Employee, id: number): Employee | null {
  if (root.id === id) return root

  for (const child of root.children || []) {
    const found = findEmployeeById(child, id)
    if (found) return found
  }

  return null
}

// Find parent of an employee
export function findParent(root: Employee, childId: number): Employee | null {
  if (root.children?.some((child) => child.id === childId)) {
    return root
  }

  for (const child of root.children || []) {
    const found = findParent(child, childId)
    if (found) return found
  }

  return null
}

// Add employee to parent
export function addEmployee(root: Employee, parentId: number, newEmployee: Employee): Employee {
  if (root.id === parentId) {
    return {
      ...root,
      children: [...(root.children || []), newEmployee],
      hasChild: true,
    }
  }

  return {
    ...root,
    children: root.children?.map((child) => addEmployee(child, parentId, newEmployee)),
  }
}

// Update employee
export function updateEmployee(root: Employee, updatedEmployee: Employee): Employee {
  if (root.id === updatedEmployee.id) {
    return { ...updatedEmployee, children: root.children }
  }

  return {
    ...root,
    children: root.children?.map((child) => updateEmployee(child, updatedEmployee)),
  }
}

// Delete employee
export function deleteEmployee(root: Employee, employeeId: number): Employee | null {
  if (root.id === employeeId) {
    return null
  }

  return {
    ...root,
    children: root.children
      ?.map((child) => deleteEmployee(child, employeeId))
      .filter((child): child is Employee => child !== null),
  }
}

// Generate next available ID
export function getNextId(root: Employee): number {
  let maxId = root.id

  function traverse(employee: Employee) {
    if (employee.id > maxId) maxId = employee.id
    employee.children?.forEach(traverse)
  }

  traverse(root)
  return maxId + 1
}

export interface Employee {
  id: number
  name: string
  last_name: string
  position_first_line: string
  position_second_line: string
  position_tooltip: string
  division: string
  division_tooltip: string
  department: string
  department_tooltip: string
  image: string
  isHonorario: boolean
  isActive: boolean
  hasChild: boolean
  children: Employee[]
}

export interface EmployeeFormData {
  name: string
  last_name: string
  position_first_line: string
  position_second_line: string
  position_tooltip: string
  division: string
  division_tooltip: string
  department: string
  department_tooltip: string
  image: string
  isHonorario: boolean
  isActive: boolean
}

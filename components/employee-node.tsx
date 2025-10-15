"use client"

import { memo } from "react"
import { Handle, Position } from "@xyflow/react"
import { Card } from "./ui/card"
import { Button } from "./ui/button"
import { ChevronDown, ChevronRight, Edit, Trash2, UserPlus } from "lucide-react"
import type { Employee } from "@/types/employee"
import { Avatar, AvatarFallback, AvatarImage } from "./ui/avatar"
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from "./ui/tooltip"

interface EmployeeNodeProps {
  data: {
    employee: Employee
    isExpanded: boolean
    onToggle: () => void
    onEdit: () => void
    onDelete: () => void
    onAddChild: () => void
  }
}

export const EmployeeNode = memo(({ data }: EmployeeNodeProps) => {
  const { employee, isExpanded, onToggle, onEdit, onDelete, onAddChild } = data
  const hasChildren = employee.hasChild && employee.children && employee.children.length > 0

  const fullPosition =
    employee.position_tooltip || `${employee.position_first_line} ${employee.position_second_line}`.trim()

  const initials = `${employee.name.charAt(0)}${employee.last_name.charAt(0)}`

  return (
    <TooltipProvider>
      <div className="relative">
        <Handle type="target" position={Position.Top} className="!bg-primary" />

        <Card className="w-72 p-4 shadow-lg hover:shadow-xl transition-all duration-300 bg-card border hover:border-primary/20 backdrop-blur-sm">
          <div className="flex flex-col gap-3">
            {/* Header with Avatar */}
            <div className="flex items-center gap-3">
              <Avatar className="h-12 w-12 border-2 border-primary/20 shadow-sm">
                <AvatarImage
                  src={employee.image || "/placeholder.svg"}
                  alt={`${employee.name} ${employee.last_name}`}
                  className="object-cover"
                />
                <AvatarFallback className="bg-primary text-primary-foreground font-semibold text-sm">{initials}</AvatarFallback>
              </Avatar>

              <div className="flex-1 min-w-0">
                <h3 className="font-semibold text-sm text-foreground truncate">
                  {employee.name} {employee.last_name}
                </h3>
                <Tooltip>
                  <TooltipTrigger asChild>
                    <p className="text-xs text-muted-foreground truncate">
                      {employee.position_first_line}
                      {employee.position_second_line && ` ${employee.position_second_line}`}
                    </p>
                  </TooltipTrigger>
                  <TooltipContent>
                    <p>{fullPosition}</p>
                  </TooltipContent>
                </Tooltip>
              </div>
            </div>

            {/* Department Info */}
            <Tooltip>
              <TooltipTrigger asChild>
                <div className="text-xs text-muted-foreground border-t border-border pt-2">
                  <p className="truncate font-medium text-foreground/80">{employee.division}</p>
                  <p className="truncate">{employee.department}</p>
                </div>
              </TooltipTrigger>
              <TooltipContent>
                <p className="font-medium">{employee.division_tooltip}</p>
                <p>{employee.department_tooltip}</p>
              </TooltipContent>
            </Tooltip>

            {/* Status Badges */}
            <div className="flex gap-2 flex-wrap">
              {employee.isActive && (
                <span className="inline-flex items-center rounded-full px-2 py-1 text-xs font-medium bg-green-50 text-green-700 ring-1 ring-green-600/20">
                  Activo
                </span>
              )}
              {employee.isHonorario && (
                <span className="inline-flex items-center rounded-full px-2 py-1 text-xs font-medium bg-blue-50 text-blue-700 ring-1 ring-blue-600/20">
                  Honorario
                </span>
              )}
            </div>

            {/* Action Buttons */}
            <div className="flex gap-1 pt-2 border-t border-border">
              {hasChildren && (
                <Tooltip>
                  <TooltipTrigger asChild>
                    <Button variant="ghost" size="sm" onClick={onToggle} className="flex-1 hover:bg-blue-50">
                      {isExpanded ? <ChevronDown className="h-4 w-4" /> : <ChevronRight className="h-4 w-4" />}
                    </Button>
                  </TooltipTrigger>
                  <TooltipContent>
                    <p>{isExpanded ? 'Colapsar' : 'Expandir'} subordinados</p>
                  </TooltipContent>
                </Tooltip>
              )}
              <Tooltip>
                <TooltipTrigger asChild>
                  <Button variant="ghost" size="sm" onClick={onAddChild} className="hover:bg-green-50">
                    <UserPlus className="h-4 w-4" />
                  </Button>
                </TooltipTrigger>
                <TooltipContent>
                  <p>Agregar subordinado</p>
                </TooltipContent>
              </Tooltip>
              <Tooltip>
                <TooltipTrigger asChild>
                  <Button variant="ghost" size="sm" onClick={onEdit} className="hover:bg-orange-50">
                    <Edit className="h-4 w-4" />
                  </Button>
                </TooltipTrigger>
                <TooltipContent>
                  <p>Editar empleado</p>
                </TooltipContent>
              </Tooltip>
              <Tooltip>
                <TooltipTrigger asChild>
                  <Button variant="ghost" size="sm" onClick={onDelete} className="hover:bg-red-50 text-red-600 hover:text-red-700">
                    <Trash2 className="h-4 w-4" />
                  </Button>
                </TooltipTrigger>
                <TooltipContent>
                  <p>Eliminar empleado</p>
                </TooltipContent>
              </Tooltip>
            </div>
          </div>
        </Card>

        {hasChildren && <Handle type="source" position={Position.Bottom} className="!bg-primary" />}
      </div>
    </TooltipProvider>
  )
})

EmployeeNode.displayName = "EmployeeNode"

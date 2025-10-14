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

        <Card className="w-64 p-4 shadow-lg hover:shadow-xl transition-shadow bg-card border-2 border-border">
          <div className="flex flex-col gap-3">
            {/* Header with Avatar */}
            <div className="flex items-center gap-3">
              <Avatar className="h-12 w-12 border-2 border-primary">
                <AvatarImage
                  src={employee.image || "/placeholder.svg"}
                  alt={`${employee.name} ${employee.last_name}`}
                />
                <AvatarFallback className="bg-primary text-primary-foreground font-semibold">{initials}</AvatarFallback>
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
                <div className="text-xs text-muted-foreground border-t pt-2">
                  <p className="truncate font-medium">{employee.division}</p>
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
                <span className="text-xs px-2 py-0.5 bg-green-100 text-green-700 rounded-full">Activo</span>
              )}
              {employee.isHonorario && (
                <span className="text-xs px-2 py-0.5 bg-blue-100 text-blue-700 rounded-full">Honorario</span>
              )}
            </div>

            {/* Action Buttons */}
            <div className="flex gap-1 pt-2 border-t">
              {hasChildren && (
                <Button variant="ghost" size="sm" onClick={onToggle} className="flex-1">
                  {isExpanded ? <ChevronDown className="h-4 w-4" /> : <ChevronRight className="h-4 w-4" />}
                </Button>
              )}
              <Button variant="ghost" size="sm" onClick={onAddChild}>
                <UserPlus className="h-4 w-4" />
              </Button>
              <Button variant="ghost" size="sm" onClick={onEdit}>
                <Edit className="h-4 w-4" />
              </Button>
              <Button variant="ghost" size="sm" onClick={onDelete}>
                <Trash2 className="h-4 w-4" />
              </Button>
            </div>
          </div>
        </Card>

        {hasChildren && <Handle type="source" position={Position.Bottom} className="!bg-primary" />}
      </div>
    </TooltipProvider>
  )
})

EmployeeNode.displayName = "EmployeeNode"

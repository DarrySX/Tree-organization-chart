"use client"

import { useCallback, useEffect, useState } from "react"
import {
  ReactFlow,
  type Node,
  type Edge,
  Controls,
  Background,
  useNodesState,
  useEdgesState,
  MarkerType,
  Panel,
} from "@xyflow/react"
import "@xyflow/react/dist/style.css"
import type { Employee } from "@/types/employee"
import { EmployeeNode } from "./employee-node"
import { Button } from "./ui/button"
import { EmployeeDialog } from "./employee-dialog"
import { Plus } from "lucide-react"
import { addEmployee, updateEmployee, deleteEmployee, getNextId } from "@/lib/org-chart-utils"

const nodeTypes = {
  employee: EmployeeNode,
}

interface OrgChartProps {
  initialData: Employee
}

export function OrgChart({ initialData }: OrgChartProps) {
  const [orgData, setOrgData] = useState<Employee>(initialData)
  const [nodes, setNodes, onNodesChange] = useNodesState([])
  const [edges, setEdges, onEdgesChange] = useEdgesState([])
  const [expandedNodes, setExpandedNodes] = useState<Set<number>>(new Set([initialData.id]))
  const [selectedEmployee, setSelectedEmployee] = useState<Employee | null>(null)
  const [dialogMode, setDialogMode] = useState<"add" | "edit" | null>(null)
  const [parentForAdd, setParentForAdd] = useState<number | null>(null)

  const buildFlowData = useCallback(() => {
    const newNodes: Node[] = []
    const newEdges: Edge[] = []

    // Configuration for spacing
    const NODE_WIDTH = 320
    const NODE_HEIGHT = 180
    const HORIZONTAL_SPACING = 80
    const VERTICAL_SPACING = 280

    // Calculate subtree width for each node
    function getSubtreeWidth(employee: Employee): number {
      const isExpanded = expandedNodes.has(employee.id)

      if (!isExpanded || !employee.children || employee.children.length === 0) {
        return NODE_WIDTH
      }

      const childrenWidth = employee.children.reduce((sum, child) => {
        return sum + getSubtreeWidth(child)
      }, 0)

      const spacingWidth = (employee.children.length - 1) * HORIZONTAL_SPACING
      return Math.max(NODE_WIDTH, childrenWidth + spacingWidth)
    }

    // Build nodes with proper positioning
    function traverse(employee: Employee, level: number, leftBound: number): number {
      const isExpanded = expandedNodes.has(employee.id)
      const subtreeWidth = getSubtreeWidth(employee)

      // Center the node in its subtree
      const x = leftBound + subtreeWidth / 2 - NODE_WIDTH / 2
      const y = level * VERTICAL_SPACING

      newNodes.push({
        id: employee.id.toString(),
        type: "employee",
        position: { x, y },
        data: {
          employee,
          isExpanded,
          onToggle: () => handleToggleExpand(employee.id),
          onEdit: () => handleEdit(employee),
          onDelete: () => handleDelete(employee.id),
          onAddChild: () => handleAddChild(employee.id),
        },
      })

      // Process children
      if (isExpanded && employee.children && employee.children.length > 0) {
        let currentX = leftBound

        employee.children.forEach((child) => {
          const childWidth = getSubtreeWidth(child)

          // Add edge
          newEdges.push({
            id: `${employee.id}-${child.id}`,
            source: employee.id.toString(),
            target: child.id.toString(),
            type: "smoothstep",
            animated: false,
            markerEnd: {
              type: MarkerType.ArrowClosed,
              width: 20,
              height: 20,
            },
            style: { stroke: "#94a3b8", strokeWidth: 2 },
          })

          // Recursively position child
          traverse(child, level + 1, currentX)
          currentX += childWidth + HORIZONTAL_SPACING
        })
      }

      return subtreeWidth
    }

    traverse(orgData, 0, 0)
    setNodes(newNodes)
    setEdges(newEdges)
  }, [orgData, expandedNodes, setNodes, setEdges])

  useEffect(() => {
    buildFlowData()
  }, [buildFlowData])

  const handleToggleExpand = (nodeId: number) => {
    setExpandedNodes((prev) => {
      const newSet = new Set(prev)
      if (newSet.has(nodeId)) {
        newSet.delete(nodeId)
      } else {
        newSet.add(nodeId)
      }
      return newSet
    })
  }

  const handleEdit = (employee: Employee) => {
    setSelectedEmployee(employee)
    setDialogMode("edit")
  }

  const handleDelete = (employeeId: number) => {
    if (employeeId === orgData.id) {
      alert("No se puede eliminar el nodo raíz")
      return
    }

    if (confirm("¿Está seguro de eliminar este empleado y todos sus subordinados?")) {
      const newData = deleteEmployee(orgData, employeeId)
      if (newData) {
        setOrgData(newData)
        setExpandedNodes((prev) => {
          const newSet = new Set(prev)
          newSet.delete(employeeId)
          return newSet
        })
      }
    }
  }

  const handleAddChild = (parentId: number) => {
    setParentForAdd(parentId)
    setDialogMode("add")
  }

  const handleAddRoot = () => {
    setParentForAdd(null)
    setDialogMode("add")
  }

  const handleSaveEmployee = (formData: any) => {
    if (dialogMode === "add") {
      const newEmployee: Employee = {
        ...formData,
        id: getNextId(orgData),
        hasChild: false,
        children: [],
      }

      if (parentForAdd !== null) {
        const newData = addEmployee(orgData, parentForAdd, newEmployee)
        setOrgData(newData)
        setExpandedNodes((prev) => new Set([...prev, parentForAdd]))
      } else {
        // Adding as new root (shouldn't happen in normal flow)
        setOrgData(newEmployee)
      }
    } else if (dialogMode === "edit" && selectedEmployee) {
      const updatedEmployee: Employee = {
        ...selectedEmployee,
        ...formData,
      }
      const newData = updateEmployee(orgData, updatedEmployee)
      setOrgData(newData)
    }

    setDialogMode(null)
    setSelectedEmployee(null)
    setParentForAdd(null)
  }

  return (
    <div className="h-screen w-full">
      <ReactFlow
        nodes={nodes}
        edges={edges}
        onNodesChange={onNodesChange}
        onEdgesChange={onEdgesChange}
        nodeTypes={nodeTypes}
        fitView
        minZoom={0.1}
        maxZoom={1.5}
        defaultViewport={{ x: 0, y: 0, zoom: 0.8 }}
      >
        <Background />
        <Controls />
        <Panel position="top-right" className="flex gap-2">
          <Button onClick={handleAddRoot} size="sm">
            <Plus className="h-4 w-4 mr-2" />
            Agregar Empleado Raíz
          </Button>
        </Panel>
      </ReactFlow>

      <EmployeeDialog
        open={dialogMode !== null}
        mode={dialogMode || "add"}
        employee={selectedEmployee}
        onClose={() => {
          setDialogMode(null)
          setSelectedEmployee(null)
          setParentForAdd(null)
        }}
        onSave={handleSaveEmployee}
      />
    </div>
  )
}

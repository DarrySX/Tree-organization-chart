"use client"

import type React from "react"

import { useEffect, useState } from "react"
import { Dialog, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle } from "./ui/dialog"
import { Button } from "./ui/button"
import { Input } from "./ui/input"
import { Label } from "./ui/label"
import { Switch } from "./ui/switch"
import type { Employee, EmployeeFormData } from "@/types/employee"

interface EmployeeDialogProps {
  open: boolean
  mode: "add" | "edit"
  employee: Employee | null
  onClose: () => void
  onSave: (data: EmployeeFormData) => void
}

export function EmployeeDialog({ open, mode, employee, onClose, onSave }: EmployeeDialogProps) {
  const [formData, setFormData] = useState<EmployeeFormData>({
    name: "",
    last_name: "",
    position_first_line: "",
    position_second_line: "",
    position_tooltip: "",
    division: "ALFERZA",
    division_tooltip: "ALFERZA",
    department: "",
    department_tooltip: "",
    image: "/images/perfil_hombre.svg",
    isHonorario: false,
    isActive: true,
  })

  useEffect(() => {
    if (mode === "edit" && employee) {
      setFormData({
        name: employee.name,
        last_name: employee.last_name,
        position_first_line: employee.position_first_line,
        position_second_line: employee.position_second_line,
        position_tooltip: employee.position_tooltip,
        division: employee.division,
        division_tooltip: employee.division_tooltip,
        department: employee.department,
        department_tooltip: employee.department_tooltip,
        image: employee.image,
        isHonorario: employee.isHonorario,
        isActive: employee.isActive,
      })
    } else {
      setFormData({
        name: "",
        last_name: "",
        position_first_line: "",
        position_second_line: "",
        position_tooltip: "",
        division: "ALFERZA",
        division_tooltip: "ALFERZA",
        department: "",
        department_tooltip: "",
        image: "/images/perfil_hombre.svg",
        isHonorario: false,
        isActive: true,
      })
    }
  }, [mode, employee, open])

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    onSave(formData)
  }

  return (
    <Dialog open={open} onOpenChange={onClose}>
      <DialogContent className="max-w-2xl max-h-[90vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle>{mode === "add" ? "Agregar Empleado" : "Editar Empleado"}</DialogTitle>
          <DialogDescription>
            {mode === "add" ? "Complete los datos del nuevo empleado" : "Modifique los datos del empleado"}
          </DialogDescription>
        </DialogHeader>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label htmlFor="name">Nombre *</Label>
              <Input
                id="name"
                value={formData.name}
                onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                required
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="last_name">Apellido *</Label>
              <Input
                id="last_name"
                value={formData.last_name}
                onChange={(e) => setFormData({ ...formData, last_name: e.target.value })}
                required
              />
            </div>
          </div>

          <div className="space-y-2">
            <Label htmlFor="position_first_line">Cargo (Línea 1) *</Label>
            <Input
              id="position_first_line"
              value={formData.position_first_line}
              onChange={(e) => setFormData({ ...formData, position_first_line: e.target.value })}
              required
            />
          </div>

          <div className="space-y-2">
            <Label htmlFor="position_second_line">Cargo (Línea 2)</Label>
            <Input
              id="position_second_line"
              value={formData.position_second_line}
              onChange={(e) => setFormData({ ...formData, position_second_line: e.target.value })}
            />
          </div>

          <div className="space-y-2">
            <Label htmlFor="position_tooltip">Cargo Completo (Tooltip)</Label>
            <Input
              id="position_tooltip"
              value={formData.position_tooltip}
              onChange={(e) => setFormData({ ...formData, position_tooltip: e.target.value })}
            />
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label htmlFor="division">División *</Label>
              <Input
                id="division"
                value={formData.division}
                onChange={(e) => setFormData({ ...formData, division: e.target.value })}
                required
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="division_tooltip">División (Tooltip)</Label>
              <Input
                id="division_tooltip"
                value={formData.division_tooltip}
                onChange={(e) => setFormData({ ...formData, division_tooltip: e.target.value })}
              />
            </div>
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label htmlFor="department">Departamento *</Label>
              <Input
                id="department"
                value={formData.department}
                onChange={(e) => setFormData({ ...formData, department: e.target.value })}
                required
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="department_tooltip">Departamento (Tooltip)</Label>
              <Input
                id="department_tooltip"
                value={formData.department_tooltip}
                onChange={(e) => setFormData({ ...formData, department_tooltip: e.target.value })}
              />
            </div>
          </div>

          <div className="space-y-2">
            <Label htmlFor="image">URL de Imagen</Label>
            <Input
              id="image"
              value={formData.image}
              onChange={(e) => setFormData({ ...formData, image: e.target.value })}
              placeholder="/images/perfil_hombre.svg"
            />
          </div>

          <div className="flex items-center justify-between p-4 border rounded-lg">
            <div className="space-y-0.5">
              <Label htmlFor="isActive">Estado Activo</Label>
              <p className="text-sm text-muted-foreground">El empleado está actualmente activo</p>
            </div>
            <Switch
              id="isActive"
              checked={formData.isActive}
              onCheckedChange={(checked) => setFormData({ ...formData, isActive: checked })}
            />
          </div>

          <div className="flex items-center justify-between p-4 border rounded-lg">
            <div className="space-y-0.5">
              <Label htmlFor="isHonorario">Honorario</Label>
              <p className="text-sm text-muted-foreground">El empleado trabaja por honorarios</p>
            </div>
            <Switch
              id="isHonorario"
              checked={formData.isHonorario}
              onCheckedChange={(checked) => setFormData({ ...formData, isHonorario: checked })}
            />
          </div>

          <DialogFooter>
            <Button type="button" variant="outline" onClick={onClose}>
              Cancelar
            </Button>
            <Button type="submit">{mode === "add" ? "Agregar" : "Guardar Cambios"}</Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  )
}

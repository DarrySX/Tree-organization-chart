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
    division: "Tecnología",
    division_tooltip: "División de Tecnología",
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
        division: "Tecnología",
        division_tooltip: "División de Tecnología",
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
      <DialogContent className="max-w-4xl max-h-[95vh] overflow-y-auto !bg-white rounded-2xl shadow-2xl border border-gray-200">
        <DialogHeader className="pb-6 border-b border-gray-200">
          <DialogTitle className="text-2xl font-bold text-gray-900 flex items-center gap-3">
            <div className="w-8 h-8 rounded-full bg-gradient-to-r from-blue-500 to-purple-500 flex items-center justify-center">
              <svg className="w-4 h-4 text-white" fill="currentColor" viewBox="0 0 20 20">
                <path fillRule="evenodd" d="M10 9a3 3 0 100-6 3 3 0 000 6zm-7 9a7 7 0 1114 0H3z" clipRule="evenodd" />
              </svg>
            </div>
            {mode === "add" ? "Agregar Empleado" : "Editar Empleado"}
          </DialogTitle>
          <DialogDescription className="text-base text-gray-600 mt-2">
            {mode === "add" ? "Complete todos los campos para agregar un nuevo miembro al equipo" : "Actualice la información del empleado según sea necesario"}
          </DialogDescription>
        </DialogHeader>

        <form onSubmit={handleSubmit} className="space-y-8 pt-6">
          {/* Información Personal */}
          <div className="bg-gradient-to-r from-blue-50 to-indigo-50 p-6 rounded-xl border border-blue-200">
            <h3 className="text-lg font-semibold text-gray-800 mb-4 flex items-center gap-2">
              <div className="w-5 h-5 rounded-full bg-blue-500 flex items-center justify-center">
                <svg className="w-3 h-3 text-white" fill="currentColor" viewBox="0 0 20 20">
                  <path fillRule="evenodd" d="M10 9a3 3 0 100-6 3 3 0 000 6zm-7 9a7 7 0 1114 0H3z" clipRule="evenodd" />
                </svg>
              </div>
              Información Personal
            </h3>
            <div className="grid grid-cols-2 gap-6">
              <div className="space-y-3">
                <Label htmlFor="name" className="text-sm font-medium text-gray-700">Nombre *</Label>
                <Input
                  id="name"
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  required
                  className="border-gray-300 focus:border-blue-500 focus:ring-2 focus:ring-blue-200 rounded-lg bg-white"
                  placeholder="Ingrese el nombre"
                />
              </div>

              <div className="space-y-3">
                <Label htmlFor="last_name" className="text-sm font-medium text-gray-700">Apellido *</Label>
                <Input
                  id="last_name"
                  value={formData.last_name}
                  onChange={(e) => setFormData({ ...formData, last_name: e.target.value })}
                  required
                  className="border-gray-300 focus:border-blue-500 focus:ring-2 focus:ring-blue-200 rounded-lg bg-white"
                  placeholder="Ingrese el apellido"
                />
              </div>
            </div>
          </div>

          {/* Información del Cargo */}
          <div className="bg-gradient-to-r from-purple-50 to-pink-50 p-6 rounded-xl border border-purple-200">
            <h3 className="text-lg font-semibold text-gray-800 mb-4 flex items-center gap-2">
              <div className="w-5 h-5 rounded-full bg-purple-500 flex items-center justify-center">
                <svg className="w-3 h-3 text-white" fill="currentColor" viewBox="0 0 20 20">
                  <path fillRule="evenodd" d="M6 6V5a3 3 0 013-3h2a3 3 0 013 3v1h2a2 2 0 012 2v6.5A2.5 2.5 0 0115.5 17h-11A2.5 2.5 0 012 14.5V8a2 2 0 012-2h2zm5-1a1 1 0 00-1 1v1h2V6a1 1 0 00-1-1z" clipRule="evenodd" />
                </svg>
              </div>
              Información del Cargo
            </h3>
            <div className="space-y-6">
              <div className="space-y-3">
                <Label htmlFor="position_first_line" className="text-sm font-medium text-gray-700">Cargo (Línea 1) *</Label>
                <Input
                  id="position_first_line"
                  value={formData.position_first_line}
                  onChange={(e) => setFormData({ ...formData, position_first_line: e.target.value })}
                  required
                  className="border-gray-300 focus:border-purple-500 focus:ring-2 focus:ring-purple-200 rounded-lg bg-white"
                  placeholder="Ej: Director General"
                />
              </div>

              <div className="space-y-3">
                <Label htmlFor="position_second_line" className="text-sm font-medium text-gray-700">Cargo (Línea 2)</Label>
                <Input
                  id="position_second_line"
                  value={formData.position_second_line}
                  onChange={(e) => setFormData({ ...formData, position_second_line: e.target.value })}
                  className="border-gray-300 focus:border-purple-500 focus:ring-2 focus:ring-purple-200 rounded-lg bg-white"
                  placeholder="Información adicional del cargo"
                />
              </div>

              <div className="space-y-3">
                <Label htmlFor="position_tooltip" className="text-sm font-medium text-gray-700">Cargo Completo (Tooltip)</Label>
                <Input
                  id="position_tooltip"
                  value={formData.position_tooltip}
                  onChange={(e) => setFormData({ ...formData, position_tooltip: e.target.value })}
                  className="border-gray-300 focus:border-purple-500 focus:ring-2 focus:ring-purple-200 rounded-lg bg-white"
                  placeholder="Descripción completa que aparecerá en el tooltip"
                />
              </div>
            </div>
          </div>

          {/* Organización */}
          <div className="bg-gradient-to-r from-green-50 to-emerald-50 p-6 rounded-xl border border-green-200">
            <h3 className="text-lg font-semibold text-gray-800 mb-4 flex items-center gap-2">
              <div className="w-5 h-5 rounded-full bg-green-500 flex items-center justify-center">
                <svg className="w-3 h-3 text-white" fill="currentColor" viewBox="0 0 20 20">
                  <path fillRule="evenodd" d="M4 4a2 2 0 012-2h8a2 2 0 012 2v12a1 1 0 110 2h-3a1 1 0 01-1-1v-6a1 1 0 00-1-1H9a1 1 0 00-1 1v6a1 1 0 01-1 1H4a1 1 0 110-2V4z" clipRule="evenodd" />
                </svg>
              </div>
              Organización
            </h3>
            <div className="space-y-6">
              <div className="grid grid-cols-2 gap-6">
                <div className="space-y-3">
                  <Label htmlFor="division" className="text-sm font-medium text-gray-700">División *</Label>
                  <Input
                    id="division"
                    value={formData.division}
                    onChange={(e) => setFormData({ ...formData, division: e.target.value })}
                    required
                    className="border-gray-300 focus:border-green-500 focus:ring-2 focus:ring-green-200 rounded-lg bg-white"
                    placeholder="Ej: Tecnología, Marketing, RRHH"
                  />
                </div>

                <div className="space-y-3">
                  <Label htmlFor="division_tooltip" className="text-sm font-medium text-gray-700">División (Tooltip)</Label>
                  <Input
                    id="division_tooltip"
                    value={formData.division_tooltip}
                    onChange={(e) => setFormData({ ...formData, division_tooltip: e.target.value })}
                    className="border-gray-300 focus:border-green-500 focus:ring-2 focus:ring-green-200 rounded-lg bg-white"
                    placeholder="Descripción de la división"
                  />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-6">
                <div className="space-y-3">
                  <Label htmlFor="department" className="text-sm font-medium text-gray-700">Departamento *</Label>
                  <Input
                    id="department"
                    value={formData.department}
                    onChange={(e) => setFormData({ ...formData, department: e.target.value })}
                    required
                    className="border-gray-300 focus:border-green-500 focus:ring-2 focus:ring-green-200 rounded-lg bg-white"
                    placeholder="Ej: Desarrollo, Ventas, Finanzas"
                  />
                </div>

                <div className="space-y-3">
                  <Label htmlFor="department_tooltip" className="text-sm font-medium text-gray-700">Departamento (Tooltip)</Label>
                  <Input
                    id="department_tooltip"
                    value={formData.department_tooltip}
                    onChange={(e) => setFormData({ ...formData, department_tooltip: e.target.value })}
                    className="border-gray-300 focus:border-green-500 focus:ring-2 focus:ring-green-200 rounded-lg bg-white"
                    placeholder="Descripción del departamento"
                  />
                </div>
              </div>
            </div>
          </div>

          {/* Configuración Adicional */}
          <div className="bg-gradient-to-r from-orange-50 to-yellow-50 p-6 rounded-xl border border-orange-200">
            <h3 className="text-lg font-semibold text-gray-800 mb-4 flex items-center gap-2">
              <div className="w-5 h-5 rounded-full bg-orange-500 flex items-center justify-center">
                <svg className="w-3 h-3 text-white" fill="currentColor" viewBox="0 0 20 20">
                  <path fillRule="evenodd" d="M11.49 3.17c-.38-1.56-2.6-1.56-2.98 0a1.532 1.532 0 01-2.286.948c-1.372-.836-2.942.734-2.106 2.106.54.886.061 2.042-.947 2.287-1.561.379-1.561 2.6 0 2.978a1.532 1.532 0 01.947 2.287c-.836 1.372.734 2.942 2.106 2.106a1.532 1.532 0 012.287.947c.379 1.561 2.6 1.561 2.978 0a1.533 1.533 0 012.287-.947c1.372.836 2.942-.734 2.106-2.106a1.533 1.533 0 01.947-2.287c1.561-.379 1.561-2.6 0-2.978a1.532 1.532 0 01-.947-2.287c.836-1.372-.734-2.942-2.106-2.106a1.532 1.532 0 01-2.287-.947zM10 13a3 3 0 100-6 3 3 0 000 6z" clipRule="evenodd" />
                </svg>
              </div>
              Configuración Adicional
            </h3>
            <div className="space-y-6">
              <div className="space-y-3">
                <Label htmlFor="image" className="text-sm font-medium text-gray-700">URL de Imagen</Label>
                <Input
                  id="image"
                  value={formData.image}
                  onChange={(e) => setFormData({ ...formData, image: e.target.value })}
                  placeholder="/images/perfil_hombre.svg"
                  className="border-gray-300 focus:border-orange-500 focus:ring-2 focus:ring-orange-200 rounded-lg bg-white"
                />
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="relative overflow-hidden bg-white border-2 border-green-200 rounded-xl shadow-sm hover:shadow-md transition-all duration-200">
                  <div className="p-5">
                    <div className="flex items-start justify-between">
                      <div className="flex-1">
                        <div className="flex items-center gap-2 mb-1">
                          <div className="w-4 h-4 rounded-full bg-green-500 flex items-center justify-center">
                            <svg className="w-2 h-2 text-white" fill="currentColor" viewBox="0 0 20 20">
                              <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                            </svg>
                          </div>
                          <Label htmlFor="isActive" className="text-sm font-semibold text-gray-800 cursor-pointer">
                            Estado Activo
                          </Label>
                        </div>
                        <p className="text-xs text-gray-600 ml-6">
                          El empleado está actualmente activo en la organización
                        </p>
                      </div>
                      <div className="ml-4">
                        <Switch
                          id="isActive"
                          checked={formData.isActive}
                          onCheckedChange={(checked) => setFormData({ ...formData, isActive: checked })}
                          className="data-[state=checked]:bg-green-500 data-[state=unchecked]:bg-gray-300 h-6 w-11 [&>span]:h-5 [&>span]:w-5 [&>span]:bg-white [&>span]:shadow-lg [&>span]:border [&>span]:border-gray-200 data-[state=checked]:[&>span]:translate-x-5 data-[state=unchecked]:[&>span]:translate-x-0"
                        />
                      </div>
                    </div>
                  </div>
                  {formData.isActive && (
                    <div className="absolute bottom-0 left-0 right-0 h-1 bg-gradient-to-r from-green-400 to-emerald-500"></div>
                  )}
                </div>

                <div className="relative overflow-hidden bg-white border-2 border-blue-200 rounded-xl shadow-sm hover:shadow-md transition-all duration-200">
                  <div className="p-5">
                    <div className="flex items-start justify-between">
                      <div className="flex-1">
                        <div className="flex items-center gap-2 mb-1">
                          <div className="w-4 h-4 rounded-full bg-blue-500 flex items-center justify-center">
                            <svg className="w-2 h-2 text-white" fill="currentColor" viewBox="0 0 20 20">
                              <path d="M8.433 7.418c.155-.103.346-.196.567-.267v1.698a2.305 2.305 0 01-.567-.267C8.07 8.34 8 8.114 8 8c0-.114.07-.34.433-.582zM11 12.849v-1.698c.22.071.412.164.567.267.364.243.433.468.433.582 0 .114-.07.34-.433.582a2.305 2.305 0 01-.567.267z" />
                              <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm1-13a1 1 0 10-2 0v.092a4.535 4.535 0 00-1.676.662C6.602 6.234 6 7.009 6 8c0 .99.602 1.765 1.324 2.246.48.32 1.054.545 1.676.662v1.941c-.391-.127-.68-.317-.843-.504a1 1 0 10-1.51 1.31c.562.649 1.413 1.076 2.353 1.253V15a1 1 0 102 0v-.092a4.535 4.535 0 001.676-.662C13.398 13.766 14 12.991 14 12c0-.99-.602-1.765-1.324-2.246A4.535 4.535 0 0011 9.092V7.151c.391.127.68.317.843.504a1 1 0 101.511-1.31c-.563-.649-1.413-1.076-2.354-1.253V5z" clipRule="evenodd" />
                            </svg>
                          </div>
                          <Label htmlFor="isHonorario" className="text-sm font-semibold text-gray-800 cursor-pointer">
                            Honorario
                          </Label>
                        </div>
                        <p className="text-xs text-gray-600 ml-6">
                          El empleado trabaja bajo modalidad de honorarios
                        </p>
                      </div>
                      <div className="ml-4">
                        <Switch
                          id="isHonorario"
                          checked={formData.isHonorario}
                          onCheckedChange={(checked) => setFormData({ ...formData, isHonorario: checked })}
                          className="data-[state=checked]:bg-blue-500 data-[state=unchecked]:bg-gray-300 h-6 w-11 [&>span]:h-5 [&>span]:w-5 [&>span]:bg-white [&>span]:shadow-lg [&>span]:border [&>span]:border-gray-200 data-[state=checked]:[&>span]:translate-x-5 data-[state=unchecked]:[&>span]:translate-x-0"
                        />
                      </div>
                    </div>
                  </div>
                  {formData.isHonorario && (
                    <div className="absolute bottom-0 left-0 right-0 h-1 bg-gradient-to-r from-blue-400 to-indigo-500"></div>
                  )}
                </div>
              </div>
            </div>
          </div>

          <DialogFooter className="pt-8 border-t border-gray-200 bg-gradient-to-r from-gray-50 to-white rounded-b-2xl -mx-6 -mb-6 px-6 pb-6">
            <div className="flex gap-4 w-full">
              <Button 
                type="button" 
                variant="outline" 
                onClick={onClose}
                className="flex-1 h-12 border-gray-300 hover:bg-gray-50 text-gray-700 rounded-lg font-medium transition-all duration-200 flex items-center justify-center gap-2"
              >
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                </svg>
                Cancelar
              </Button>
              <Button 
                type="submit"
                className="flex-1 h-12 bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 text-white rounded-lg font-medium shadow-lg transition-all duration-200 transform hover:scale-[1.02] flex items-center justify-center gap-2"
              >
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                </svg>
                {mode === "add" ? "Agregar Empleado" : "Guardar Cambios"}
              </Button>
            </div>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  )
}

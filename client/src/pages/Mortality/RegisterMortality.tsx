import { useState } from "react";
import { useLocation } from "wouter";
import Button from "@/components/ui/Button";
import Input from "@/components/ui/Input";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/Card";
import { useMortality } from "@/hooks/useMortality";
import { useGroups } from "@/hooks/useGroups";

export default function RegisterMortality() {
  const [, setLocation] = useLocation();
  const { groups } = useGroups();
  const { create, isCreating } = useMortality();

  const [formData, setFormData] = useState({
    groupId: "",
    date: new Date().toISOString().split("T")[0],
    quantity: "",
    cause: "",
    notes: "",
  });
  const [error, setError] = useState("");

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    setError("");
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!formData.groupId || !formData.date || !formData.quantity || !formData.cause) {
      setError("Por favor, preencha todos os campos obrigatórios");
      return;
    }

    try {
      create({
        groupId: formData.groupId,
        date: formData.date,
        quantity: parseInt(formData.quantity),
        cause: formData.cause,
        notes: formData.notes,
      });
      setLocation("/mortality");
    } catch (err) {
      setError("Erro ao registrar mortalidade");
    }
  };

  return (
    <div className="max-w-2xl mx-auto">
      <div className="mb-6">
        <h1 className="text-3xl font-bold text-foreground">Registrar Mortalidade</h1>
        <p className="text-muted-foreground mt-1">
          Registre os óbitos do seu grupo de aves
        </p>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Novo Registro de Mortalidade</CardTitle>
          <CardDescription>
            Preencha os dados de mortalidade
          </CardDescription>
        </CardHeader>
        <CardContent>
          <form onSubmit={handleSubmit} className="space-y-4">
            {error && (
              <div className="p-3 bg-destructive/10 text-destructive rounded-lg text-sm">
                {error}
              </div>
            )}

            <div>
              <label className="block text-sm font-medium text-foreground mb-2">
                Grupo *
              </label>
              <select
                name="groupId"
                value={formData.groupId}
                onChange={handleChange}
                disabled={isCreating}
                className="w-full px-4 py-2 rounded-lg border-2 border-input bg-background text-foreground focus:outline-none focus:ring-2 focus:ring-primary focus:border-primary disabled:opacity-50"
              >
                <option value="">Selecione um grupo</option>
                {groups.map((group: any) => (
                  <option key={group.id} value={group.id}>
                    {group.name} ({group.species})
                  </option>
                ))}
              </select>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <Input
                label="Data"
                type="date"
                name="date"
                value={formData.date}
                onChange={handleChange}
                disabled={isCreating}
              />

              <Input
                label="Quantidade"
                type="number"
                name="quantity"
                value={formData.quantity}
                onChange={handleChange}
                placeholder="0"
                disabled={isCreating}
              />

              <Input
                label="Causa"
                name="cause"
                value={formData.cause}
                onChange={handleChange}
                placeholder="Ex: Doença, Predador"
                disabled={isCreating}
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-foreground mb-2">
                Notas
              </label>
              <textarea
                name="notes"
                value={formData.notes}
                onChange={handleChange}
                placeholder="Adicione observações..."
                disabled={isCreating}
                className="w-full px-4 py-2 rounded-lg border-2 border-input bg-background text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary focus:border-primary disabled:opacity-50"
                rows={4}
              />
            </div>

            <div className="flex gap-3 pt-4">
              <Button
                type="submit"
                variant="primary"
                className="flex-1"
                isLoading={isCreating}
              >
                Registrar Mortalidade
              </Button>
              <Button
                type="button"
                variant="outline"
                className="flex-1"
                onClick={() => setLocation("/mortality")}
                disabled={isCreating}
              >
                Cancelar
              </Button>
            </div>
          </form>
        </CardContent>
      </Card>
    </div>
  );
}

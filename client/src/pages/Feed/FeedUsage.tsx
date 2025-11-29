import { useState } from "react";
import { useLocation } from "wouter";
import Button from "@/components/ui/Button";
import Input from "@/components/ui/Input";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/Card";
import EmptyState from "@/components/ui/EmptyState";
import Loading from "@/components/ui/Loading";
import { useFeed } from "@/hooks/useFeed";
import { useGroups } from "@/hooks/useGroups";
import { formatDate } from "@/utils/date";
import { formatQuantity, formatCurrency } from "@/utils/format";

export default function FeedUsage() {
  const [, setLocation] = useLocation();
  const { groups } = useGroups();
  const { feeds, isLoading, isCreating, isDeleting, create, delete: deleteFeed } = useFeed();

  const [showForm, setShowForm] = useState(false);
  const [formData, setFormData] = useState({
    groupId: "",
    date: new Date().toISOString().split("T")[0],
    quantity: "",
    type: "",
    cost: "",
    supplier: "",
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

    if (!formData.groupId || !formData.date || !formData.quantity || !formData.type) {
      setError("Por favor, preencha todos os campos obrigatórios");
      return;
    }

    try {
      create({
        groupId: formData.groupId,
        date: formData.date,
        quantity: parseInt(formData.quantity),
        type: formData.type,
        cost: formData.cost ? parseFloat(formData.cost) : undefined,
        supplier: formData.supplier,
        notes: formData.notes,
      });
      setFormData({
        groupId: "",
        date: new Date().toISOString().split("T")[0],
        quantity: "",
        type: "",
        cost: "",
        supplier: "",
        notes: "",
      });
      setShowForm(false);
    } catch (err) {
      setError("Erro ao registrar alimentação");
    }
  };

  const handleDelete = (id: string) => {
    if (confirm("Tem certeza que deseja deletar este registro?")) {
      deleteFeed(id);
    }
  };

  if (isLoading) {
    return <Loading fullScreen message="Carregando alimentação..." />;
  }

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-3xl font-bold text-foreground">Alimentação</h1>
          <p className="text-muted-foreground mt-1">
            Gerencie o uso de ração dos seus grupos
          </p>
        </div>
        <Button
          variant="primary"
          onClick={() => setShowForm(!showForm)}
        >
          {showForm ? "Cancelar" : "+ Novo Registro"}
        </Button>
      </div>

      {showForm && (
        <Card>
          <CardHeader>
            <CardTitle>Novo Registro de Alimentação</CardTitle>
            <CardDescription>
              Registre o uso de ração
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
                  label="Quantidade (kg)"
                  type="number"
                  step="0.1"
                  name="quantity"
                  value={formData.quantity}
                  onChange={handleChange}
                  placeholder="0"
                  disabled={isCreating}
                />

                <Input
                  label="Tipo de Ração"
                  name="type"
                  value={formData.type}
                  onChange={handleChange}
                  placeholder="Ex: Ração Premium"
                  disabled={isCreating}
                />

                <Input
                  label="Custo (R$)"
                  type="number"
                  step="0.01"
                  name="cost"
                  value={formData.cost}
                  onChange={handleChange}
                  placeholder="0.00"
                  disabled={isCreating}
                />

                <Input
                  label="Fornecedor"
                  name="supplier"
                  value={formData.supplier}
                  onChange={handleChange}
                  placeholder="Ex: Fornecedor X"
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
                  Registrar Alimentação
                </Button>
              </div>
            </form>
          </CardContent>
        </Card>
      )}

      {feeds.length === 0 ? (
        <EmptyState
          icon="🌾"
          title="Nenhum registro de alimentação"
          description="Comece registrando o uso de ração dos seus grupos"
          action={
            <Button
              variant="primary"
              onClick={() => setShowForm(true)}
            >
              Registrar Alimentação
            </Button>
          }
        />
      ) : (
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="border-b border-border">
                <th className="text-left py-3 px-4 font-semibold text-foreground">Data</th>
                <th className="text-left py-3 px-4 font-semibold text-foreground">Quantidade</th>
                <th className="text-left py-3 px-4 font-semibold text-foreground">Tipo</th>
                <th className="text-left py-3 px-4 font-semibold text-foreground">Custo</th>
                <th className="text-left py-3 px-4 font-semibold text-foreground">Fornecedor</th>
                <th className="text-left py-3 px-4 font-semibold text-foreground">Ações</th>
              </tr>
            </thead>
            <tbody>
              {feeds.map((feed) => (
                <tr key={feed.id} className="border-b border-border hover:bg-muted/50">
                  <td className="py-3 px-4">{formatDate(feed.date)}</td>
                  <td className="py-3 px-4">{formatQuantity(feed.quantity)} kg</td>
                  <td className="py-3 px-4">{feed.type}</td>
                  <td className="py-3 px-4">{feed.cost ? formatCurrency(feed.cost) : "-"}</td>
                  <td className="py-3 px-4">{feed.supplier || "-"}</td>
                  <td className="py-3 px-4">
                    <Button
                      variant="destructive"
                      size="sm"
                      onClick={() => handleDelete(feed.id)}
                      isLoading={isDeleting}
                    >
                      Deletar
                    </Button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}

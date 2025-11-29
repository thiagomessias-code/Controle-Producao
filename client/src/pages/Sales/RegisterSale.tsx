import { useState } from "react";
import { useLocation } from "wouter";
import Button from "@/components/ui/Button";
import Input from "@/components/ui/Input";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/Card";
import { useSales } from "@/hooks/useSales";
import { useGroups } from "@/hooks/useGroups";

export default function RegisterSale() {
  const [, setLocation] = useLocation();
  const { groups } = useGroups();
  const { create, isCreating } = useSales();

  const [formData, setFormData] = useState({
    groupId: "",
    date: new Date().toISOString().split("T")[0],
    quantity: "",
    unitPrice: "",
    buyer: "",
    paymentMethod: "cash" as "cash" | "check" | "transfer" | "other",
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

    if (!formData.groupId || !formData.date || !formData.quantity || !formData.unitPrice) {
      setError("Por favor, preencha todos os campos obrigatórios");
      return;
    }

    try {
      create({
        groupId: formData.groupId,
        date: formData.date,
        quantity: parseInt(formData.quantity),
        unitPrice: parseFloat(formData.unitPrice),
        buyer: formData.buyer,
        paymentMethod: formData.paymentMethod,
        notes: formData.notes,
      });
      setLocation("/sales");
    } catch (err) {
      setError("Erro ao registrar venda");
    }
  };

  return (
    <div className="max-w-2xl mx-auto">
      <div className="mb-6">
        <h1 className="text-3xl font-bold text-foreground">Registrar Venda</h1>
        <p className="text-muted-foreground mt-1">
          Registre uma nova venda de aves ou produtos
        </p>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Nova Venda</CardTitle>
          <CardDescription>
            Preencha os dados da venda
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
                label="Preço Unitário (R$)"
                type="number"
                step="0.01"
                name="unitPrice"
                value={formData.unitPrice}
                onChange={handleChange}
                placeholder="0.00"
                disabled={isCreating}
              />

              <Input
                label="Comprador"
                name="buyer"
                value={formData.buyer}
                onChange={handleChange}
                placeholder="Nome do comprador"
                disabled={isCreating}
              />

              <div>
                <label className="block text-sm font-medium text-foreground mb-2">
                  Forma de Pagamento
                </label>
                <select
                  name="paymentMethod"
                  value={formData.paymentMethod}
                  onChange={handleChange}
                  disabled={isCreating}
                  className="w-full px-4 py-2 rounded-lg border-2 border-input bg-background text-foreground focus:outline-none focus:ring-2 focus:ring-primary focus:border-primary disabled:opacity-50"
                >
                  <option value="cash">Dinheiro</option>
                  <option value="check">Cheque</option>
                  <option value="transfer">Transferência</option>
                  <option value="other">Outro</option>
                </select>
              </div>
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
                Registrar Venda
              </Button>
              <Button
                type="button"
                variant="outline"
                className="flex-1"
                onClick={() => setLocation("/sales")}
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

import { useState, useEffect } from "react";
import { useLocation, useRoute } from "wouter";
import Button from "@/components/ui/Button";
import Input from "@/components/ui/Input";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/Card";
import Loading from "@/components/ui/Loading";
import { useIncubationById, useIncubation } from "@/hooks/useIncubation";
import { formatDate, getDaysDifference } from "@/utils/date";
import { formatQuantity } from "@/utils/format";

export default function IncubationDetails() {
  const [, setLocation] = useLocation();
  const [, params] = useRoute("/incubation/:id");
  const incubationId = params?.id || "";

  const { incubation, isLoading } = useIncubationById(incubationId);
  const { update, isUpdating } = useIncubation();

  const [formData, setFormData] = useState({
    status: "incubating" as "incubating" | "hatched" | "failed",
    actualHatchDate: "",
    hatchedQuantity: "",
    temperature: "",
    humidity: "",
  });

  useEffect(() => {
    if (incubation) {
      setFormData({
        status: incubation.status,
        actualHatchDate: incubation.actualHatchDate || "",
        hatchedQuantity: incubation.hatchedQuantity?.toString() || "",
        temperature: incubation.temperature.toString(),
        humidity: incubation.humidity.toString(),
      });
    }
  }, [incubation]);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    try {
      update({
        id: incubationId,
        data: {
          status: formData.status,
          actualHatchDate: formData.actualHatchDate,
          hatchedQuantity: formData.hatchedQuantity ? parseInt(formData.hatchedQuantity) : undefined,
          temperature: parseFloat(formData.temperature),
          humidity: parseFloat(formData.humidity),
        },
      });
      setLocation("/incubation");
    } catch (err) {
      console.error("Erro ao atualizar incubação");
    }
  };

  if (isLoading || !incubation) {
    return <Loading fullScreen message="Carregando incubação..." />;
  }

  const daysIncubating = getDaysDifference(new Date(incubation.startDate), new Date());
  const expectedDays = getDaysDifference(new Date(incubation.startDate), new Date(incubation.expectedHatchDate));

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-start">
        <div>
          <h1 className="text-3xl font-bold text-foreground">{incubation.batchNumber}</h1>
          <p className="text-muted-foreground mt-1">
            <span className="px-2 py-1 rounded text-xs font-medium bg-blue-100 text-blue-800 capitalize">
              {incubation.status}
            </span>
          </p>
        </div>
        <Button
          variant="outline"
          onClick={() => setLocation("/incubation")}
        >
          Voltar
        </Button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        <Card>
          <CardContent className="pt-6">
            <p className="text-sm text-muted-foreground">Ovos</p>
            <p className="text-2xl font-bold">{formatQuantity(incubation.eggQuantity)}</p>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="pt-6">
            <p className="text-sm text-muted-foreground">Eclodiram</p>
            <p className="text-2xl font-bold">{formatQuantity(incubation.hatchedQuantity || 0)}</p>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="pt-6">
            <p className="text-sm text-muted-foreground">Dias Incubando</p>
            <p className="text-2xl font-bold">{daysIncubating}</p>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="pt-6">
            <p className="text-sm text-muted-foreground">Dias Esperados</p>
            <p className="text-2xl font-bold">{expectedDays}</p>
          </CardContent>
        </Card>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Atualizar Incubação</CardTitle>
          <CardDescription>
            Modifique os dados da incubação
          </CardDescription>
        </CardHeader>
        <CardContent>
          <form onSubmit={handleSubmit} className="space-y-4">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium text-foreground mb-2">
                  Status
                </label>
                <select
                  name="status"
                  value={formData.status}
                  onChange={handleChange}
                  disabled={isUpdating}
                  className="w-full px-4 py-2 rounded-lg border-2 border-input bg-background text-foreground focus:outline-none focus:ring-2 focus:ring-primary focus:border-primary disabled:opacity-50"
                >
                  <option value="incubating">Incubando</option>
                  <option value="hatched">Eclodido</option>
                  <option value="failed">Falhou</option>
                </select>
              </div>

              <Input
                label="Data Real de Eclosão"
                type="date"
                name="actualHatchDate"
                value={formData.actualHatchDate}
                onChange={handleChange}
                disabled={isUpdating}
              />

              <Input
                label="Quantidade Eclodida"
                type="number"
                name="hatchedQuantity"
                value={formData.hatchedQuantity}
                onChange={handleChange}
                disabled={isUpdating}
              />

              <Input
                label="Temperatura (°C)"
                type="number"
                step="0.1"
                name="temperature"
                value={formData.temperature}
                onChange={handleChange}
                disabled={isUpdating}
              />

              <Input
                label="Umidade (%)"
                type="number"
                name="humidity"
                value={formData.humidity}
                onChange={handleChange}
                disabled={isUpdating}
              />
            </div>

            <div className="flex gap-3 pt-4">
              <Button
                type="submit"
                variant="primary"
                className="flex-1"
                isLoading={isUpdating}
              >
                Salvar Alterações
              </Button>
              <Button
                type="button"
                variant="outline"
                className="flex-1"
                onClick={() => setLocation("/incubation")}
                disabled={isUpdating}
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

import { useLocation, useRoute } from "wouter";
import Button from "@/components/ui/Button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/Card";
import Loading from "@/components/ui/Loading";
import { useGroupById } from "@/hooks/useGroups";
import { useProduction } from "@/hooks/useProduction";
import { useMortality } from "@/hooks/useMortality";
import { useFeed } from "@/hooks/useFeed";
import { useSales } from "@/hooks/useSales";
import { formatDate, getDaysDifference } from "@/utils/date";
import { formatQuantity } from "@/utils/format";

export default function GroupDetails() {
  const [, setLocation] = useLocation();
  const [match, params] = useRoute("/groups/:id");
  const groupId = params?.id || "";

  const { group, isLoading: groupLoading } = useGroupById(groupId);
  const { productions } = useProduction(groupId);
  const { mortalities } = useMortality(groupId);
  const { feeds } = useFeed(groupId);
  const { sales } = useSales(groupId);

  if (groupLoading || !group) {
    return <Loading fullScreen message="Carregando grupo..." />;
  }

  const ageInDays = getDaysDifference(new Date(group.birthDate), new Date());

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-start">
        <div>
          <h1 className="text-3xl font-bold text-foreground">{group.name}</h1>
          <p className="text-muted-foreground mt-1">{group.species}</p>
        </div>
        <div className="flex gap-2">
          <Button
            variant="secondary"
            onClick={() => setLocation(`/groups/${groupId}/edit`)}
          >
            Editar
          </Button>
          <Button
            variant="outline"
            onClick={() => setLocation(`/groups/${groupId}/qrcode`)}
          >
            QR Code
          </Button>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        <Card>
          <CardContent className="pt-6">
            <p className="text-sm text-muted-foreground">Quantidade</p>
            <p className="text-2xl font-bold">{formatQuantity(group.quantity)}</p>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="pt-6">
            <p className="text-sm text-muted-foreground">Idade (dias)</p>
            <p className="text-2xl font-bold">{ageInDays}</p>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="pt-6">
            <p className="text-sm text-muted-foreground">Status</p>
            <p className="text-2xl font-bold capitalize">{group.status}</p>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="pt-6">
            <p className="text-sm text-muted-foreground">Localização</p>
            <p className="text-2xl font-bold">{group.location}</p>
          </CardContent>
        </Card>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <Card>
          <CardHeader>
            <CardTitle>Informações Gerais</CardTitle>
          </CardHeader>
          <CardContent className="space-y-3">
            <div>
              <p className="text-sm text-muted-foreground">Data de Nascimento</p>
              <p className="font-semibold">{formatDate(group.birthDate)}</p>
            </div>
            <div>
              <p className="text-sm text-muted-foreground">Criado em</p>
              <p className="font-semibold">{formatDate(group.createdAt)}</p>
            </div>
            {group.notes && (
              <div>
                <p className="text-sm text-muted-foreground">Notas</p>
                <p className="font-semibold">{group.notes}</p>
              </div>
            )}
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Estatísticas</CardTitle>
          </CardHeader>
          <CardContent className="space-y-3">
            <div>
              <p className="text-sm text-muted-foreground">Registros de Produção</p>
              <p className="font-semibold">{productions.length}</p>
            </div>
            <div>
              <p className="text-sm text-muted-foreground">Registros de Mortalidade</p>
              <p className="font-semibold">{mortalities.length}</p>
            </div>
            <div>
              <p className="text-sm text-muted-foreground">Registros de Alimentação</p>
              <p className="font-semibold">{feeds.length}</p>
            </div>
            <div>
              <p className="text-sm text-muted-foreground">Registros de Vendas</p>
              <p className="font-semibold">{sales.length}</p>
            </div>
          </CardContent>
        </Card>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        <Button
          variant="primary"
          className="w-full"
          onClick={() => setLocation(`/production?groupId=${groupId}`)}
        >
          Registrar Produção
        </Button>
        <Button
          variant="primary"
          className="w-full"
          onClick={() => setLocation(`/mortality?groupId=${groupId}`)}
        >
          Registrar Mortalidade
        </Button>
        <Button
          variant="primary"
          className="w-full"
          onClick={() => setLocation(`/feed?groupId=${groupId}`)}
        >
          Registrar Alimentação
        </Button>
        <Button
          variant="primary"
          className="w-full"
          onClick={() => setLocation(`/sales?groupId=${groupId}`)}
        >
          Registrar Venda
        </Button>
      </div>
    </div>
  );
}

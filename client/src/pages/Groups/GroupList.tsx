import { useState } from "react";
import { useLocation } from "wouter";
import Button from "@/components/ui/Button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/Card";
import EmptyState from "@/components/ui/EmptyState";
import { SkeletonGroupCard } from "@/components/SkeletonCard";
import { useGroups } from "@/hooks/useGroups";
import { formatDate } from "@/utils/date";
import { formatQuantity } from "@/utils/format";

export default function GroupList() {
  const [, setLocation] = useLocation();
  const { groups, isLoading, isDeleting, delete: deleteGroup } = useGroups();

  const handleDelete = (id: string) => {
    if (confirm("Tem certeza que deseja deletar este grupo?")) {
      deleteGroup(id);
    }
  };

  if (isLoading) {
    return (
      <div className="space-y-6">
        <div className="flex justify-between items-center">
          <div className="space-y-1">
            <div className="h-8 bg-gray-200 rounded w-48"></div>
            <div className="h-4 bg-gray-200 rounded w-64"></div>
          </div>
          <div className="h-10 w-32 bg-gray-200 rounded"></div>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          <SkeletonGroupCard />
          <SkeletonGroupCard />
          <SkeletonGroupCard />
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-3xl font-bold text-foreground">Grupos</h1>
          <p className="text-muted-foreground mt-1">
            Gerencie seus grupos de aves
          </p>
        </div>
        <Button
          variant="primary"
          onClick={() => setLocation("/groups/create")}
        >
          + Novo Grupo
        </Button>
      </div>

      {groups.length === 0 ? (
        <EmptyState
          icon="🐔"
          title="Nenhum grupo cadastrado"
          description="Comece criando um novo grupo de aves para gerenciar sua produção"
          action={
            <Button
              variant="primary"
              onClick={() => setLocation("/groups/create")}
            >
              Criar Primeiro Grupo
            </Button>
          }
        />
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {groups.map((group: any) => (
            <Card key={group.id} className="hover:shadow-lg transition-shadow">
              <CardHeader>
                <CardTitle className="text-lg">{group.name}</CardTitle>
                <CardDescription>{group.species}</CardDescription>
              </CardHeader>
              <CardContent className="space-y-3">
                <div className="grid grid-cols-2 gap-2 text-sm">
                  <div>
                    <p className="text-muted-foreground">Quantidade</p>
                    <p className="font-semibold">{formatQuantity(group.quantity)}</p>
                  </div>
                  <div>
                    <p className="text-muted-foreground">Status</p>
                    <p className="font-semibold capitalize">{group.status}</p>
                  </div>
                  <div>
                    <p className="text-muted-foreground">Localização</p>
                    <p className="font-semibold text-xs">{group.location}</p>
                  </div>
                  <div>
                    <p className="text-muted-foreground">Data de Nascimento</p>
                    <p className="font-semibold text-xs">{formatDate(group.birthDate)}</p>
                  </div>
                </div>

                <div className="flex gap-2 pt-2">
                  <Button
                    variant="outline"
                    size="sm"
                    className="flex-1"
                    onClick={() => setLocation(`/groups/${group.id}`)}
                  >
                    Detalhes
                  </Button>
                  <Button
                    variant="ghost"
                    size="sm"
                    onClick={() => setLocation(`/groups/${group.id}/qrcode`)}
                  >
                    QR Code
                  </Button>
                  <Button
                    variant="destructive"
                    size="sm"
                    onClick={() => handleDelete(group.id)}
                    isLoading={isDeleting}
                  >
                    Deletar
                  </Button>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      )}
    </div>
  );
}

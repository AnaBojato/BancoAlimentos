"use client";

import { useEffect, useState } from "react";
import { Button } from "@/components/ui/button";

export default function Home() {
  const [data, setData] = useState<any>(null);

  useEffect(() => {
    fetch("http://localhost:3000/api/test") // cambia por tu ruta real
      .then(res => res.json())
      .then(data => setData(data))
      .catch(err => console.error(err));
  }, []);

  return (
    <main className="flex flex-col items-center justify-center min-h-screen gap-6">
      <h1 className="text-3xl font-bold">
        Bienvenida 🚀
      </h1>

      <Button>Botón de prueba</Button>

      <div className="mt-6 w-full max-w-md">
        <h2 className="font-semibold">Respuesta del backend:</h2>
        <pre className="bg-gray-100 p-4 rounded mt-2 text-sm">
          {JSON.stringify(data, null, 2)}
        </pre>
      </div>
    </main>
  );
}
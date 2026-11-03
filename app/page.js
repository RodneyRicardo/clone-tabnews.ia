const nomes = ["Rodney", "Cristhiane", "João Gabriel", "Victor Hugo"];

export default function Home() {
  return (
    <ul>
      {nomes.map((nome) => (
        <li key={nome}>{nome}</li>
      ))}
    </ul>
  );
}

import Project1 from "./components/projects/Project1";
import Project2 from "./components/projects/Project2";
import Project3 from "./components/projects/Project3";

const projectComponents: Record<string, React.FC> = {
  "1": Project1,
  "2": Project2,
  "3": Project3,
};

export default function ProjectPage({ params }: { params: { id: string } }) {
  const Component = projectComponents[params.id];
  if (!Component) return <p>Proyecto no encontrado 😢</p>;
  return <Component />;
}

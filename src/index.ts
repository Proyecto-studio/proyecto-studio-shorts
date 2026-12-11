import { registerRoot } from "remotion";
import { RootComponent } from "./Root";

// Registra el componente raíz de Remotion.
// Esto es lo que Remotion Studio y `remotion render` buscan al iniciar.
registerRoot(RootComponent);

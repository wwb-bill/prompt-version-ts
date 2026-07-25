# prompt-version-ts

TypeScript-native prompt version control. Variants, A/B testing, template rendering.

```typescript
import { PromptVersioner } from "prompt-version-ts";
const pv = new PromptVersioner();
pv.addVariant("greet", "Hello {{name}}!", "1.0.0");
pv.runTrial("v1", "v2", 0.85, 0.72); // { winner: "v1", significant: true }
```

MIT

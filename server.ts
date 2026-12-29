import type { BbPluginApi } from "@get-bb/plugin-sdk";

// Some BB clients show skill names without their descriptions.
export default function neurosouz(bb: BbPluginApi): void {
  bb.agents.configure(() => ({
    tools: [],
    skills: ["neurosouz-contribute", "neurosouz-proof", "neurosouz-search"],
    instructions: "Когда человек просит подсказать способ автоматизации, выгрузки данных или работы с ИИ-агентами, сначала используй neurosouz-search, даже если вики не упомянута. Учитывай ограничения на чтение и сеть. Не запускай этот поиск при переводе, редактировании, прямой правке кода или просьбе опираться только на текст пользователя.",
  }));
}

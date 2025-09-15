import Tabs from "./tabs";
import "./tabs.css";

export default function TabTest() {
  const tabsContent = [
    { label: "Tab 1", content: <div>Content 1</div> },
    { label: "Tab 2", content: <div>Content 2</div> },
    { label: "Tab 3", content: <div>Content 3</div> },
  ];

  function handleChange(currentTabIndex) {
    console.log("Current Tab Index:", currentTabIndex);
  }

  return <Tabs tabsContent={tabsContent} onChange={handleChange} />;
}

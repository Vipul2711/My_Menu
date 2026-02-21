import menu from "./menuData";
import "./App.css";
import chef from "./assets/chef.png";
import food1 from "./assets/food1.jpg";
import food2 from "./assets/food2.jpg";
import food3 from "./assets/food3.jpg";
function Section({ title, items }) {
  return (
    <div className="section fade-in">
      <h2>{title}</h2>
      {items.map((item, index) => (
        <div key={index} className="menu-item">
          <span>{item.name}</span>
          {item.note ? (
            <span className="note">{item.note}</span>
          ) : (
            <span className="price">
              {item.half} / {item.full}
            </span>
          )}
        </div>
      ))}
    </div>
  );
}

function App() {
  return (
    <div className="menu-wrapper">

      <div className="menu-container">
      <img src={chef} alt="chef" className="chef-logo" />
        <h1 className="title">
          <span>विपुल</span> चायनिज सेंटर
        </h1>
        <div className="title-line"></div>

        <div className="columns">
          <div>
            <Section title="स्टार्टर" items={menu.starters} />
            <Section title="नूडल्स" items={menu.noodles} />
          </div>

          <div>
            <Section title="राईस" items={menu.rice} />
            <Section title="सूप" items={menu.soup} />
          </div>
        </div>

        <div className="food-images fade-in">
          <img src={food1} alt="food1" />
          <img src={food2} alt="food2" />
          <img src={food3} alt="food3" />
        </div>

        <div className="owner">श्री. विजय सुर्वे मो. ९७६३६२१०४८</div>
      </div>
    </div>
  );
}

export default App;

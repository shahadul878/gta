// Featured listings. Edit this list to add, remove or reorder cards.
// On WordPress this becomes a "Listing" post type shown by a Divi module.
(() => {
  const LISTINGS = [
    { type: "Business for sale", title: "Convenience & Variety Store", location: "Milton", url: "/project/established-convenience-variety-store-in-milton/" },
    { type: "Business for sale", title: "Dry Cleaning Business", location: "Burlington", url: "/businesses-for-sale/" },
    { type: "Franchise for sale", title: "Established Pizza Franchise", location: "Burlington", url: "/businesses-for-sale/" },
  ];

  const create = (tag, className, text) => {
    const element = document.createElement(tag);
    element.className = className;
    element.textContent = text;
    return element;
  };

  const toCard = ({ type, title, location, url }) => {
    const card = create("a", "card listing", "");
    card.href = url;
    card.append(
      create("small", "", type),
      create("h3", "", title),
      create("p", "", `${location}, Ontario · Price on request`),
      create("span", "textlink", "View details →")
    );
    return card;
  };

  document.getElementById("listing-cards").append(...LISTINGS.map(toCard));
})();

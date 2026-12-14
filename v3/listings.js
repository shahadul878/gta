// Featured listings. Edit this list to add, remove or reorder cards.
// On WordPress this becomes a "Listing" post type shown by a Divi module.
(() => {
  const photo = (id) => `https://images.unsplash.com/photo-${id}?auto=format&fit=crop&w=900&q=80`;
  const listing = (badge, title, location, status, price, priceNote, image, url = "/businesses-for-sale/") =>
    ({ badge, title, location, status, price, priceNote, image: photo(image), url });

  const LISTINGS = [
    listing("Business for Sale", "Established Business Opportunity", "Greater Toronto Area", "Sample listing", "Price on request", "Details subject to qualification", "1556761175-b413da4baf72"),
    listing("Franchise", "Food Service Franchise Opportunity", "Ontario", "Sample listing", "Investment on request", "Territory availability on enquiry", "1555396273-367ea4eb4db5", "/franchising/"),
    listing("Business for Sale", "Professional Services Business", "Ontario", "Sample listing", "Price on request", "Further information on enquiry", "1497366811353-6870744d04b2"),
    listing("Business for Sale", "Convenience & Variety Store", "Milton", "Availability to confirm", "Price on request", "Further information on enquiry", "1604719312566-8912e9227c6a", "/project/established-convenience-variety-store-in-milton/"),
    listing("Business for Sale", "Dry Cleaning Business", "Burlington", "Availability to confirm", "Price on request", "Further information on enquiry", "1545173168-9f1947eebb7f"),
    listing("Franchise", "Established Pizza Franchise", "Burlington", "Availability to confirm", "Price on request", "Further information on enquiry", "1513104890138-7c749659a591"),
  ];

  // Shown only where the seller authorises it; replace per listing on the live site.
  const FACTS = [["Revenue", "On request"], ["Cash flow", "On request"], ["Reference", "To be assigned"]];

  const create = (tag, className = "", ...children) => {
    const element = document.createElement(tag);
    element.className = className;
    element.append(...children);
    return element;
  };

  const toCard = ({ badge, title, location, status, price, priceNote, image, url }) => {
    const picture = create("div", "listing-image", create("span", "listing-badge", badge));
    picture.style.backgroundImage = `url("${image}")`;
    const link = create("a", "text-link", "View Details →");
    link.href = url;
    return create("article", "listing-card", picture,
      create("div", "listing-content",
        create("h3", "", title),
        create("div", "listing-meta", create("span", "", `⌖ ${location}`), create("span", "", `◷ ${status}`)),
        create("dl", "listing-facts", ...FACTS.flatMap(([term, value]) => [create("dt", "", term), create("dd", "", value)])),
        create("div", "listing-price", create("strong", "", price, create("small", "", priceNote)), link)));
  };

  document.getElementById("listing-cards").append(...LISTINGS.map(toCard));
})();

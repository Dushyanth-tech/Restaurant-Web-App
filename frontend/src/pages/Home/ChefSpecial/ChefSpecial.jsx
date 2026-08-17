import "./ChefSpecial.css";

function ChefSpecial({
  eyebrow = "Chef's Signature",
  title = "Charcoal Grilled Lobster",
  description = "Slow-charred over open flame, finished with brown butter and citrus. A dish born from our Executive Chef's years on the coast — built around one idea: let the fire do the talking.",
  chefName = "Chef Arvind Rao",
  chefTitle = "Executive Chef",
  image = "https://plus.unsplash.com/premium_photo-1707581577440-d258dbb0120c?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1yZWxhdGVkfDIwfHx8ZW58MHx8fHx8",
  onReserve = () => {},
}) {
  return (
    <section className="chef-special" id="signature">
      <div className="chef-special-inner">
        <div className="chef-special-media">
          <img src={image} alt={title} />
          <div className="chef-special-media-frame" aria-hidden="true" />
        </div>

        <div className="chef-special-content">
          <span className="chef-special-eyebrow">{eyebrow}</span>
          <h2 className="chef-special-title">{title}</h2>
          <p className="chef-special-desc">{description}</p>

          <div className="chef-special-signature">
            <div className="chef-special-avatar" aria-hidden="true">
              {chefName
                .split(" ")
                .map((w) => w[0])
                .join("")}
            </div>
            <div>
              <p className="chef-special-chef-name">{chefName}</p>
              <p className="chef-special-chef-title">{chefTitle}</p>
            </div>
          </div>

          <button className="chef-special-cta" onClick={onReserve}>
            Reserve This Table
          </button>
        </div>
      </div>
    </section>
  );
}

export default ChefSpecial;
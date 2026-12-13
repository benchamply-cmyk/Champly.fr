(() => {
  if (!window.CMS || !window.React) return;
  const h = window.React.createElement;
  const value = (entry, ...path) => entry.getIn(["data", ...path]);
  const plain = (item) => item?.toJS ? item.toJS() : item;
  const locales = ["en", "fr", "es"];
  const language = (item, locale) => plain(item)?.[locale] || "";
  const section = (title, children) => h("section", { className: "cms-section" }, h("h2", null, title), children);
  const card = (title, description) => h("article", { className: "cms-card" }, h("h3", null, title), h("p", null, description));

  window.CMS.registerPreviewStyle("/admin/preview.css");
  window.CMS.registerPreviewTemplate("nautic-editorial", function NauticPreview({ entry }) {
      return h("main", { className: "cms-preview" }, locales.map((locale) => {
        const headline = language(value(entry, "hero", "headline"), locale);
        const paragraphs = language(value(entry, "professionalProfile", "paragraphs"), locale);
        return h("div", { key: locale, lang: locale },
          h("p", { className: "cms-locale" }, locale.toUpperCase()),
          h("header", { className: "cms-hero" },
            h("p", null, language(value(entry, "hero", "tagline"), locale)),
            h("h1", null, (Array.isArray(headline) ? headline : []).map((line, index) => h("span", { key: index }, line))),
            h("p", null, language(value(entry, "hero", "subtitle"), locale)),
            h("p", null, language(value(entry, "hero", "description"), locale))
          ),
          section(language(value(entry, "professionalProfile", "sectionTitle"), locale),
            h("div", null,
              h("h3", null, language(value(entry, "professionalProfile", "headline"), locale)),
              (Array.isArray(paragraphs) ? paragraphs : []).map((text, index) => h("p", { key: index }, text))
            )
          ),
          section(language(value(entry, "expertiseHeader", "sectionTitle"), locale),
            h("p", null, language(value(entry, "expertiseHeader", "valueLabel"), locale))
          ),
          section(language(value(entry, "industryHeader", "sectionTitle"), locale),
            h("p", null, language(value(entry, "industryHeader", "headline"), locale))
          )
        );
      }));
  });

  for (const [name, titleField, descriptionField] of [
    ["expertise", "title", "shortDescription"],
    ["industry-applications", "title", "description"],
  ]) {
    window.CMS.registerPreviewTemplate(name, function CollectionPreview({ entry }) {
        const items = plain(value(entry, "items")) || [];
        return h("main", { className: "cms-preview" }, locales.map((locale) =>
          h("section", { key: locale, lang: locale },
            h("p", { className: "cms-locale" }, locale.toUpperCase()),
            h("div", { className: "cms-grid" }, items.filter((item) => item.visible).sort((a, b) => a.order - b.order)
              .map((item) => h("div", { key: item.id }, card(language(item[titleField], locale), language(item[descriptionField], locale)))))
          )
        ));
    });
  }
})();

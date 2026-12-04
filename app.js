(function () {
  const data = window.PORTFOLIO_CONTENT;
  if (!data) return;

  // 1. Personal Introduction
  const picEl = document.getElementById("dpic");
  if (picEl && data.intro.photo) {
    const img = document.createElement("img");
    img.src = data.intro.photo;
    img.alt = data.intro.photoAlt || data.intro.name;
    img.className = "ppic";
    picEl.appendChild(img);
  }

  const nameEl = document.getElementById("pname");
  if (nameEl) nameEl.textContent = data.intro.name;

  const tagEl = document.getElementById("ptagline");
  if (tagEl) tagEl.textContent = data.intro.tagline;

  const dicoEl = document.getElementById("dico");
  if (dicoEl) {
    (data.intro.links || []).forEach(function (link) {
      const a = document.createElement("a");
      a.href = link.href;
      a.title = link.label;
      const img = document.createElement("img");
      img.src = link.icon;
      img.alt = link.label;
      img.className = "iico";
      a.appendChild(img);
      dicoEl.appendChild(a);
    });

    if (data.intro.emailRot13) {
      const emailIcon = document.createElement("img");
      emailIcon.src = "assets/cemail.svg";
      emailIcon.alt = "Email";
      emailIcon.className = "iico";
      emailIcon.id = "iemail";
      emailIcon.title = "click to reveal";
      emailIcon.style.cursor = "pointer";
      dicoEl.appendChild(emailIcon);

      const rot13 = function (message) {
        const alpha =
          "abcdefghijklmnopqrstuvwxyzabcdefghijklmABCDEFGHIJKLMNOPQRSTUVWXYZABCDEFGHIJKLM";
        return message.replace(/[a-z]/gi, function (letter) {
          return alpha[alpha.indexOf(letter) + 13];
        });
      };

      var emailShown = false;
      emailIcon.addEventListener("click", function () {
        const demail = document.getElementById("demail");
        const decoded = rot13(data.intro.emailRot13);
        const note = data.intro.emailNote ? "<br>" + data.intro.emailNote : "";
        demail.innerHTML =
          '<a href="mailto:' + decoded + '">' + decoded + "</a>" + note;
        emailShown = !emailShown;
        demail.style.opacity = emailShown ? 1 : 0;
      });
    }
  }

  // 1b. Minimal Editorial Navbar above divider line
  const navEl = document.getElementById("topnav");
  if (navEl && data.nav) {
    const brand = document.createElement("a");
    brand.className = "topnav-brand";
    brand.href = "#dhead";
    brand.textContent = data.nav.brand || data.intro.name;

    const linksWrap = document.createElement("div");
    linksWrap.className = "topnav-links";
    (data.nav.links || []).forEach(function (item) {
      const a = document.createElement("a");
      a.href = item.href;
      a.textContent = item.label;
      linksWrap.appendChild(a);
    });

    navEl.appendChild(brand);
    navEl.appendChild(linksWrap);
  }

  // 2. Professional Timeline
  const historyEl = document.getElementById("history");
  if (historyEl && Array.isArray(data.timeline) && data.timeline.length > 0) {
    data.timeline.forEach(function (item) {
      const entry = document.createElement("div");
      entry.className = "entry row";

      const timespan = document.createElement("div");
      timespan.className = "timespan";
      timespan.textContent = item.timespan || "";

      const ico = document.createElement("div");
      ico.className = "ico";
      const dot = document.createElement("div");
      dot.className = "entry-dot";
      ico.appendChild(dot);
      if (item.image) {
        const img = document.createElement("img");
        img.src = item.image;
        img.alt = item.imageAlt || "";
        ico.appendChild(img);
      }

      const desc = document.createElement("div");
      desc.className = "desc";
      desc.innerHTML = item.html || "";

      entry.appendChild(timespan);
      entry.appendChild(ico);
      entry.appendChild(desc);
      historyEl.appendChild(entry);
    });
  }

  // 3. Biography
  const bioSection = document.getElementById("bio");
  const bioContent = document.getElementById("bio-content");
  if (bioSection && bioContent && Array.isArray(data.bio) && data.bio.length > 0) {
    data.bio.forEach(function (para, idx) {
      const p = document.createElement("p");
      p.textContent = para;
      if (idx === 0) p.style.marginTop = "0";
      bioContent.appendChild(p);
    });
  } else if (bioSection) {
    bioSection.style.display = "none";
  }

  // 4. Featured Talks (omit if empty)
  const talksBand = document.getElementById("talks-band");
  const talksRow = document.getElementById("talks-row");
  if (talksBand && talksRow && Array.isArray(data.talks) && data.talks.length > 0) {
    data.talks.forEach(function (talk) {
      const card = document.createElement("div");
      card.className = "card";
      card.innerHTML =
        '<a href="' +
        talk.href +
        '"><div class="ccimg"><img src="' +
        talk.image +
        '" alt="' +
        (talk.title || "") +
        '" /></div></a><div class="cdesc">' +
        talk.title +
        "</div>";
      talksRow.appendChild(card);
    });
  } else if (talksBand) {
    talksBand.style.display = "none";
  }

  // 5. Teaching (omit if empty)
  const teachingEl = document.getElementById("teaching-section");
  const teachingBody = document.getElementById("teaching-body");
  if (
    teachingEl &&
    teachingBody &&
    data.teaching &&
    ((data.teaching.introHtml && data.teaching.introHtml.length > 0) ||
      (Array.isArray(data.teaching.items) && data.teaching.items.length > 0))
  ) {
    if (data.teaching.introHtml) {
      const introDiv = document.createElement("div");
      introDiv.style.marginBottom = "10px";
      introDiv.innerHTML = data.teaching.introHtml;
      teachingBody.appendChild(introDiv);
    }
    if (Array.isArray(data.teaching.items) && data.teaching.items.length > 0) {
      const ul = document.createElement("ul");
      ul.className = "tul";
      data.teaching.items.forEach(function (item, idx) {
        const li = document.createElement("li");
        li.className =
          idx < data.teaching.items.length - 1 ? "til tilb" : "til";
        li.innerHTML = item;
        ul.appendChild(li);
      });
      teachingBody.appendChild(ul);
    }
  } else if (teachingEl) {
    teachingEl.style.display = "none";
  }

  // 6. Featured Writing (omit if empty)
  const writingBand = document.getElementById("writing-band");
  const writingBody = document.getElementById("writing-body");
  if (
    writingBand &&
    writingBody &&
    data.writing &&
    Array.isArray(data.writing.posts) &&
    data.writing.posts.length > 0
  ) {
    if (data.writing.introHtml) {
      const introDiv = document.createElement("div");
      introDiv.innerHTML = data.writing.introHtml;
      writingBody.appendChild(introDiv);
    }
    const ul = document.createElement("ul");
    ul.className = "nodot";
    data.writing.posts.forEach(function (post) {
      const li = document.createElement("li");
      li.innerHTML =
        (post.date ? post.date + " " : "") +
        '<a href="' +
        post.href +
        '">' +
        post.title +
        "</a>";
      ul.appendChild(li);
    });
    writingBody.appendChild(ul);
  } else if (writingBand) {
    writingBand.style.display = "none";
  }

  // 7. Pet Projects
  const projectsEl = document.getElementById("pet-projects");
  if (projectsEl && Array.isArray(data.projects) && data.projects.length > 0) {
    data.projects.forEach(function (proj) {
      const wrapper = document.createElement("div");
      wrapper.className = "project";

      const pico = document.createElement("div");
      pico.className = "pico";
      const img = document.createElement("img");
      img.src = proj.image;
      img.alt = proj.name;
      pico.appendChild(img);

      const pdesc = document.createElement("div");
      pdesc.className = "pdesc";

      let linksHtml = "";
      if (Array.isArray(proj.links) && proj.links.length > 0) {
        linksHtml =
          " " +
          proj.links
            .map(function (l) {
              return '[<a href="' + l.href + '">' + l.label + "</a>]";
            })
            .join(" ");
      }

      pdesc.innerHTML =
        "<strong>" +
        proj.name +
        "</strong> — <em>" +
        proj.subtitle +
        "</em>." +
        linksHtml +
        " " +
        proj.description +
        (proj.tech
          ? '<div class="ptech">Stack: ' + proj.tech + "</div>"
          : "");

      const pend = document.createElement("div");
      pend.className = "pend";

      wrapper.appendChild(pico);
      wrapper.appendChild(pdesc);
      wrapper.appendChild(pend);
      projectsEl.appendChild(wrapper);
    });
  }

  // 8. Research Papers & Technical Notes (with thumbnail + PDF/code links)
  const pubsEl = document.getElementById("publications-section");
  const pubsList = document.getElementById("publications-list");
  if (pubsEl && pubsList && Array.isArray(data.publications) && data.publications.length > 0) {
    data.publications.forEach(function (pub) {
      const item = document.createElement("div");
      item.className = "pub-item";

      if (pub.image) {
        const thumb = document.createElement("div");
        thumb.className = "pub-thumb";
        const img = document.createElement("img");
        img.src = pub.image;
        img.alt = pub.title;
        img.loading = "lazy";
        if (pub.href) {
          const a = document.createElement("a");
          a.href = pub.href;
          a.target = "_blank";
          a.rel = "noopener noreferrer";
          a.appendChild(img);
          thumb.appendChild(a);
        } else {
          thumb.appendChild(img);
        }
        item.appendChild(thumb);
      }

      const div = document.createElement("div");
      div.className = "pub";

      const titleHtml = pub.href
        ? '<a href="' + pub.href + '">' + pub.title + "</a>"
        : pub.title;
      const venueText = [pub.venue, pub.year].filter(Boolean).join(" · ");

      const allLinks = [];
      if (pub.pdfUrl) {
        allLinks.push('[<a href="' + pub.pdfUrl + '">PDF</a>]');
      }
      if (Array.isArray(pub.links)) {
        pub.links.forEach(function (l) {
          allLinks.push('[<a href="' + l.href + '">' + l.label + "</a>]");
        });
      }

      div.innerHTML =
        '<div class="pub-title">' +
        titleHtml +
        '</div>' +
        (venueText ? '<div class="pub-venue">' + venueText + "</div>" : "") +
        (pub.authors ? '<div class="pub-authors">' + pub.authors + "</div>" : "") +
        (pub.abstract ? '<div class="pub-abstract">' + pub.abstract + "</div>" : "") +
        (allLinks.length > 0
          ? '<div class="pub-links">' + allLinks.join(" ") + "</div>"
          : "");

      const end = document.createElement("div");
      end.className = "pend";

      item.appendChild(div);
      item.appendChild(end);
      pubsList.appendChild(item);
    });
  } else if (pubsEl) {
    pubsEl.style.display = "none";
  }

  // 9. Miscellaneous
  const miscEl = document.getElementById("misc-section");
  const miscList = document.getElementById("misc-list");
  if (miscEl && miscList && Array.isArray(data.misc) && data.misc.length > 0) {
    data.misc.forEach(function (item) {
      const li = document.createElement("li");
      li.innerHTML = item;
      miscList.appendChild(li);
    });
  } else if (miscEl) {
    miscEl.style.display = "none";
  }

  // 10. Minimal Two-Column Footer
  const footerEl = document.getElementById("site-footer");
  if (footerEl && data.footer) {
    const container = document.createElement("div");
    container.className = "container footer-grid";

    const ul = document.createElement("ul");
    ul.className = "footer-links";
    (data.footer.links || []).forEach(function (l) {
      const li = document.createElement("li");
      if (l.icon) {
        const img = document.createElement("img");
        img.src = l.icon;
        img.alt = "";
        li.appendChild(img);
      }
      const a = document.createElement("a");
      a.href = l.href;
      a.textContent = l.label;
      li.appendChild(a);
      ul.appendChild(li);
    });

    const noteDiv = document.createElement("div");
    noteDiv.className = "footer-note";
    (data.footer.notes || []).forEach(function (n) {
      const p = document.createElement("p");
      p.innerHTML = n;
      noteDiv.appendChild(p);
    });

    container.appendChild(ul);
    container.appendChild(noteDiv);
    footerEl.appendChild(container);
  }
})();

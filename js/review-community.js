/* Nobody Critics — future community features.
   Intentionally inactive until authenticated backend integration is built.
   This file makes no network requests, saves no data and exposes no controls.
   The permanent data-review-id on each review identifies that individual review.
   Do not derive IDs from movie title alone: Daniel and Ross may review the same film.
*/
(() => {
  "use strict";
  const mount = document.querySelector("main.review-page > .review-community");
  if (!mount) return;
  const article = mount.closest("main.review-page");
  if (!article.dataset.reviewId || mount.dataset.reviewId !== article.dataset.reviewId) return;
  // Keep this inert until real, authorized API actions and sign-in checks are implemented.
  mount.hidden = true;
  mount.setAttribute("inert", "");
  mount.dataset.communityStatus = "inactive";
  const heading = document.createElement("h2");
  heading.textContent = "Community Discussion";
  const actions = document.createElement("div");
  actions.className = "review-community-actions";
  for (const [action, label] of [
    ["like", "Like"], ["dislike", "Dislike"],
    ["follow", "Follow discussion"], ["bookmark", "Save review"]
  ]) {
    const button = document.createElement("button");
    button.type = "button";
    button.disabled = true;
    button.dataset.action = action;
    button.setAttribute("aria-pressed", "false");
    button.textContent = label;
    actions.append(button);
  }
  const comments = document.createElement("section");
  comments.className = "review-comments";
  comments.setAttribute("aria-label", "Comments");
  const note = document.createElement("p");
  note.textContent = "Sign in or create an account to join the conversation.";
  comments.append(note);
  mount.replaceChildren(heading, actions, comments);
})();

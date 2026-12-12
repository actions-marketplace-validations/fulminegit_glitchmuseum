const repo = import.meta.env.VITE_GITHUB_REPOSITORY;
export const repositoryUrl =
  typeof repo === "string" && /^[a-z\d_.-]+\/[a-z\d_.-]+$/i.test(repo)
    ? "https://github.com/" + repo
    : null;

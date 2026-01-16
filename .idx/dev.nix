{ pkgs, ... }: {
  channel = "stable-24.05"; # Or "unstable"
  packages = [
    pkgs.nodejs_20
  ];
  idx = {
    extensions = [
      
    ];
    workspace = {
      onCreate = {
        npm-install = "npm install";
      };
      onStart = {
        # Example: start a dev server
        # run-server = "npm run dev";
      };
    };
  };
}

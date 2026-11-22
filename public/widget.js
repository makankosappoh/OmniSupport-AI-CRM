(function () {
    try {
        var script = document.currentScript;
        if (!script) return;

        var widgetId = script.getAttribute("data-id");
        if (!widgetId) {
            console.error("[OmniSupportAI] Missing data-id");
            return;
        }

        // change this to your real domain after hosting
        var APP_URL = "https://omnisupportai.vercel.app/";

        fetch(APP_URL + "/api/widgets/session", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            credentials: "omit",
            body: JSON.stringify({ widgetId: widgetId }),
        })
            .then(function (res) {
                if (!res.ok) throw new Error("Session request failed: " + res.status);
                return res.json();
            })
            .then(function (data) {
                if (!data || !data.token) throw new Error("No token in response");

                var iframe = document.createElement("iframe");
                iframe.src = APP_URL + "/embed?token=" + encodeURIComponent(data.token);
                iframe.setAttribute("title", "Support Chat");
                iframe.setAttribute("allowtransparency", "true");
                iframe.style.cssText =
                    "position:fixed;bottom:20px;right:20px;width:60px;height:60px;" +
                    "border:none;z-index:99999;border-radius:30px;background:transparent;" +
                    "transition:all 0.3s ease;color-scheme:normal;";
                document.body.appendChild(iframe);

                window.addEventListener("message", function (event) {
                    if (event.origin !== APP_URL) return; // only trust our own embed page
                    if (event.data && event.data.type === "resize") {
                        iframe.style.width = event.data.width;
                        iframe.style.height = event.data.height;
                        iframe.style.borderRadius = event.data.borderRadius || "12px";
                        if (event.data.boxShadow) iframe.style.boxShadow = event.data.boxShadow;
                    }
                });
            })
            .catch(function (error) {
                console.error("[OmniSupportAI] Error creating session:", error);
            });
    } catch (error) {
        console.error("[OmniSupportAI] Error loading widget:", error);
    }
})();
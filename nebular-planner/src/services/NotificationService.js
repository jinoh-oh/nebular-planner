export const requestNotificationPermission = async () => {
    if (!("Notification" in window)) {
        alert("이 브라우저는 데스크톱 알림을 지원하지 않습니다.");
        return false;
    }

    let permission = Notification.permission;

    if (permission === "default") {
        permission = await Notification.requestPermission();
    }

    return permission === "granted";
};

export const sendNotification = (title, body) => {
    if (Notification.permission === "granted") {
        if (navigator.serviceWorker && navigator.serviceWorker.controller) {
            navigator.serviceWorker.ready.then(registration => {
                registration.showNotification(title, {
                    body: body,
                    icon: "/vite.svg",
                    vibrate: [200, 100, 200]
                });
            });
        } else {
            // Fallback for desktop/dev
            new Notification(title, {
                body: body,
                icon: "/vite.svg"
            });
        }
    }
};

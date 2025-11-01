export function getUserDataFromCookie() {
    // Find the 'user_data' cookie string
    const name = 'user_data='; // Use 'app_user_data=' if you prefixed it
    const decodedCookie = decodeURIComponent(document.cookie);
    const ca = decodedCookie.split(';');

    for (let i = 0; i < ca.length; i++) {
        let c = ca[i];
        while (c.charAt(0) === ' ') {
            c = c.substring(1);
        }
        if (c.indexOf(name) === 0) {
            const cookieString = c.substring(name.length, c.length);
            try {
                // Parse the JSON string back into an object
                return JSON.parse(cookieString);
            } catch (e) {
                console.error("Failed to parse user data cookie:", e);
                return null;
            }
        }
    }
    return null;
}
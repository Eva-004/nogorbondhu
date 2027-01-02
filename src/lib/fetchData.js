export const getAllUsers = async () => {
    const res = await fetch(`${process.env.NEXT_PUBLIC_SERVER_URL}/users`);
    const data = await res.json();
    const filteredData = data.filter(dt => dt.role !== "admin");
    return filteredData;
}
export const getRoles = async () => {
    const res = await fetch(`${process.env.NEXT_PUBLIC_SERVER_URL}/roles`);
    const data = await res.json();
    return data;
}
export const getAuthorities = async () => {
    const res = await fetch(`${process.env.NEXT_PUBLIC_SERVER_URL}/authorities`);
    const data = await res.json();
    return data;
}
export const getDepartments = async () => {
    const res = await fetch(`${process.env.NEXT_PUBLIC_SERVER_URL}/departments`);
    const data = await res.json();
    return data;
}
export const getDepartment = async (id) => {
    const res = await fetch(`${process.env.NEXT_PUBLIC_SERVER_URL}/departments`);
    const data = await res.json();
    const dept = data.find(dt => dt._id === id);
    return dept?.departmentName ?? "—";
}
export const getAuthority = async (id) => {
    const res = await fetch(`${process.env.NEXT_PUBLIC_SERVER_URL}/authorities`);
    const data = await res.json();
    const auth = data.find(at => at._id === id);
    return auth?.authorityName ?? "—";
}
export const getReports = async () => {
    const res = await fetch(`${process.env.NEXT_PUBLIC_SERVER_URL}/reports`);
    const data = await res.json();
    return data;
}
export const getCategories = async () => {
    const res = await fetch(`${process.env.NEXT_PUBLIC_SERVER_URL}/problemCategories`);
    const data = await res.json();
    return data;
}
export const getReport = async (id) => {
    const res = await fetch(`${process.env.NEXT_PUBLIC_SERVER_URL}/reports/${id}`);
    const data = await res.json();
    return data;
}
export const searchReports = async (search) => {
    const res = await fetch(
        `${process.env.NEXT_PUBLIC_SERVER_URL}/reports/search?search=${encodeURIComponent(search)}`
    );

    return handleResponse(res);
};
export const resolveReport = async (id, data) => {
    const res = await fetch(
        `${process.env.NEXT_PUBLIC_SERVER_URL}/reports/${id}/resolve`,
        {
            method: "PATCH",
            headers: {
                "Content-Type": "application/json",
            },
            body: JSON.stringify(data),
        }
    );

    return handleResponse(res);
};
export const uploadImage = async (image) => {
    const formData = new FormData();
    formData.append("image", image);

    const res = await fetch(
        `${process.env.NEXT_PUBLIC_SERVER_URL}/upload-image`,
        {
            method: "POST",
            body: formData,
        }
    );

    return handleResponse(res);
};
export const updateReport = async (id, data) => {
    const res = await fetch(
        `${process.env.NEXT_PUBLIC_SERVER_URL}/reports/${id}`,
        {
            method: "PATCH",
            headers: {
                "Content-Type": "application/json",
            },
            body: JSON.stringify(data),
        }
    );

    return handleResponse(res);
};

export const deleteReport = async (id, userId) => {
    const res = await fetch(
        `${process.env.NEXT_PUBLIC_SERVER_URL}/reports/${id}`,
        {
            method: "DELETE",
            headers: {
                "Content-Type": "application/json",
            },
            body: JSON.stringify({ userId }),
        }
    );

    return handleResponse(res);
};
export const getNotifications = async (userId) => {
    const res = await fetch(`${process.env.NEXT_PUBLIC_SERVER_URL}/notifications/${userId}`);
    const data = await res.json();
    return data;
}

const handleResponse = async (res) => {
    const data = await res.json();

    if (!res.ok) {
        throw new Error(data.message || "Something went wrong");
    }

    return data;
};

export const getAnnouncements = async () => {
    const res = await fetch(`${process.env.NEXT_PUBLIC_SERVER_URL}/announcements`);
    return handleResponse(res);
};

export const createAnnouncement = async (announcement) => {
    const res = await fetch(`${process.env.NEXT_PUBLIC_SERVER_URL}/announcements`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(announcement),
    });

    return handleResponse(res);
};

export const updateAnnouncement = async (id, announcement) => {
    const res = await fetch(`${process.env.NEXT_PUBLIC_SERVER_URL}/announcements/${id}`, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(announcement),
    });

    return handleResponse(res);
};

export const deleteAnnouncement = async (id) => {
    const res = await fetch(`${process.env.NEXT_PUBLIC_SERVER_URL}/announcements/${id}`, {
        method: "DELETE",
    });

    return handleResponse(res);
};

export const getDashboardData = async () => {
    const [reports, users, authorities, departments, announcements] =
        await Promise.all([
            getReports(),
            getAllUsers(),
            getAuthorities(),
            getDepartments(),
            getAnnouncements(),
        ]);

    return {
        reports,
        users,
        authorities,
        departments,
        announcements,
    };
};

export const getDashboardReportData = async () => {
    const [reports, announcements] = await Promise.all([
        getReports(),
        getAnnouncements(),
    ]);

    return {
        reports,
        announcements,
    };
};
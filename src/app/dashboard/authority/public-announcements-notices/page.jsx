
import AnnouncementManagement from "@/components/dashboard/admin/announcements/AnnouncementManagement";
import { auth } from "@/lib/auth";
import { getCategories } from "@/lib/fetchData";
import { headers } from "next/headers";

const AuthorityAnnouncementsPage = async () => {
    const session = await auth.api.getSession({
        headers: await headers(),
    });

    const user = session?.user;
    const allCategories = await getCategories();

    const authorityCategories = allCategories.filter(
        (category) => category.authorityId === user?.authority
    );

    return (
        <AnnouncementManagement
            role="authority"
            authorityCategories={authorityCategories}
        />
    );
};

export default AuthorityAnnouncementsPage;
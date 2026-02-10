import { useState } from "react";
import AdminTable from "../components/AdminTable";
import { useLanguage } from "../contexts/LanguageContext";
import { reviews } from "../mock/adminData";

function ReviewsManagement() {
  const { t } = useLanguage();
  const [searchTerm, setSearchTerm] = useState("");

  const filteredReviews = reviews.filter(review => 
    !searchTerm || 
    review.user?.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    review.post?.Title.toLowerCase().includes(searchTerm.toLowerCase()) ||
    review.comment.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const columns = [
    {
      key: "user",
      label: t("admin.reviewer") || "Reviewer",
      render: (value, row) => row.user ? row.user.name : "N/A",
    },
    {
      key: "post",
      label: t("admin.apartment") || "Apartment",
      render: (value, row) => row.post ? row.post.Title : "N/A",
    },
    {
      key: "rating",
      label: t("admin.rating") || "Rating",
      render: (value) => (
        <span className="bg-yellow-200 dark:bg-yellow-600 px-2 py-1 rounded-md text-sm">
          {"⭐".repeat(value)} ({value}/5)
        </span>
      ),
    },
    {
      key: "comment",
      label: t("admin.comment") || "Comment",
      render: (value) =>
        value
          ? value.length > 50
            ? value.substring(0, 50) + "..."
            : value
          : "N/A",
    },
    {
      key: "created_at",
      label: "Date",
      render: (value) => value ? new Date(value).toLocaleDateString() : "N/A",
    },
  ];

  const actions = (review) => [
    {
      label: t("admin.remove") || "Remove",
      onClick: () => {
        console.log('Remove review:', review.id);
      },
      variant: 'danger',
    },
  ];

  return (
    <div className="px-5 mx-auto max-w-[1366px]">
      <h1 className="text-3xl font-bold text-[#444] dark:text-white mb-8">{t('admin.reviews') || 'Reviews Management'}</h1>
      
      <div className="mb-4">
        <input
          type="text"
          placeholder={t('admin.search') || 'Search...'}
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          className="w-full max-w-md px-4 py-2 border dark:border-gray-600 dark:bg-gray-800 dark:text-white rounded-md outline-none"
        />
      </div>

      <AdminTable
        columns={columns}
        data={filteredReviews}
        actions={actions}
        loading={false}
      />
    </div>
  );
}

export default ReviewsManagement;

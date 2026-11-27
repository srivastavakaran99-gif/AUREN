import { useEffect, useState } from "react";
import axios from "axios";
import { toast } from "sonner";
import {
  FiMail,
  FiTrash2,
  FiCheckCircle,
  FiClock,
  FiRefreshCw,
} from "react-icons/fi";

const AdminContactMessages = () => {
  const [messages, setMessages] = useState([]);
  const [loading, setLoading] = useState(true);

  const fetchMessages = async () => {
    try {
      setLoading(true);

      const token = localStorage.getItem("userToken");

      const response = await axios.get(
        `${import.meta.env.VITE_BACKEND_URL}/api/admin/contact-messages`,
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );

      setMessages(response.data.messages || []);
    } catch (error) {
      console.error("Fetch Messages Error:", error);

      toast.error(
        error.response?.data?.message ||
          "Unable to load contact messages"
      );
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchMessages();
  }, []);

  const markAsRead = async (id) => {
    try {
      const token = localStorage.getItem("userToken");

      await axios.put(
        `${import.meta.env.VITE_BACKEND_URL}/api/admin/contact-messages/${id}`,
        {},
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );

      setMessages((prev) =>
        prev.map((item) =>
          item._id === id
            ? { ...item, status: "Read" }
            : item
        )
      );

      toast.success("Message marked as read");
    } catch (error) {
      toast.error(
        error.response?.data?.message ||
          "Unable to update message"
      );
    }
  };

  const deleteMessage = async (id) => {
    const confirmDelete = window.confirm(
      "Are you sure you want to delete this message?"
    );

    if (!confirmDelete) return;

    try {
      const token = localStorage.getItem("userToken");

      await axios.delete(
        `${import.meta.env.VITE_BACKEND_URL}/api/admin/contact-messages/${id}`,
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );

      setMessages((prev) =>
        prev.filter((item) => item._id !== id)
      );

      toast.success("Message deleted successfully");
    } catch (error) {
      toast.error(
        error.response?.data?.message ||
          "Unable to delete message"
      );
    }
  };

  const newMessages = messages.filter(
    (item) => item.status === "New"
  ).length;

  return (
    <div className="min-h-screen bg-[#f8f7ff] p-5 sm:p-8">
      <div className="mx-auto max-w-7xl">

        {/* Header */}
        <div className="mb-8 flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
          <div>
            <p className="text-xs font-bold uppercase tracking-[0.2em] text-purple-600">
              Customer Communication
            </p>

            <h1 className="mt-2 text-3xl font-extrabold text-gray-900">
              Contact Messages
            </h1>

            <p className="mt-2 text-sm text-gray-500">
              View and manage messages received from customers.
            </p>
          </div>

          <button
            type="button"
            onClick={fetchMessages}
            className="flex items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-violet-600 to-fuchsia-600 px-5 py-3 text-sm font-bold text-white shadow-lg transition hover:-translate-y-0.5"
          >
            <FiRefreshCw />
            Refresh
          </button>
        </div>

        {/* Statistics */}
        <div className="mb-8 grid gap-5 sm:grid-cols-2">
          <div className="rounded-2xl border border-purple-100 bg-white p-6 shadow-sm">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-500">
                  Total Messages
                </p>

                <h2 className="mt-2 text-3xl font-extrabold text-gray-900">
                  {messages.length}
                </h2>
              </div>

              <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-purple-50 text-xl text-purple-600">
                <FiMail />
              </div>
            </div>
          </div>

          <div className="rounded-2xl border border-purple-100 bg-white p-6 shadow-sm">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-500">
                  New Messages
                </p>

                <h2 className="mt-2 text-3xl font-extrabold text-purple-600">
                  {newMessages}
                </h2>
              </div>

              <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-purple-50 text-xl text-purple-600">
                <FiClock />
              </div>
            </div>
          </div>
        </div>

        {/* Messages */}
        {loading ? (
          <div className="rounded-2xl bg-white p-12 text-center shadow-sm">
            <p className="text-sm font-medium text-gray-500">
              Loading messages...
            </p>
          </div>
        ) : messages.length === 0 ? (
          <div className="rounded-2xl border border-purple-100 bg-white p-12 text-center shadow-sm">
            <FiMail className="mx-auto text-4xl text-purple-300" />

            <h2 className="mt-4 text-xl font-bold text-gray-800">
              No Messages Yet
            </h2>

            <p className="mt-2 text-sm text-gray-500">
              Customer messages will appear here.
            </p>
          </div>
        ) : (
          <div className="space-y-5">
            {messages.map((item) => (
              <div
                key={item._id}
                className="rounded-2xl border border-purple-100 bg-white p-6 shadow-sm transition hover:shadow-md"
              >
                <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-start">

                  <div className="min-w-0">
                    <div className="flex flex-wrap items-center gap-3">
                      <h3 className="text-lg font-extrabold text-gray-900">
                        {item.subject}
                      </h3>

                      <span
                        className={`rounded-full px-3 py-1 text-xs font-bold ${
                          item.status === "New"
                            ? "bg-purple-100 text-purple-700"
                            : "bg-emerald-100 text-emerald-700"
                        }`}
                      >
                        {item.status}
                      </span>
                    </div>

                    <p className="mt-3 text-sm font-semibold text-gray-800">
                      {item.name}
                    </p>

                    <a
                      href={`mailto:${item.email}`}
                      className="mt-1 inline-block text-sm text-purple-600 hover:underline"
                    >
                      {item.email}
                    </a>

                    <p className="mt-4 whitespace-pre-wrap text-sm leading-7 text-gray-600">
                      {item.message}
                    </p>

                    <p className="mt-4 text-xs text-gray-400">
                      Received:{" "}
                      {new Date(item.createdAt).toLocaleString()}
                    </p>
                  </div>

                  <div className="flex shrink-0 items-center gap-2">
                    {item.status === "New" && (
                      <button
                        type="button"
                        onClick={() => markAsRead(item._id)}
                        title="Mark as read"
                        className="flex h-10 w-10 items-center justify-center rounded-xl bg-emerald-50 text-emerald-600 transition hover:bg-emerald-100"
                      >
                        <FiCheckCircle />
                      </button>
                    )}

                    <button
                      type="button"
                      onClick={() => deleteMessage(item._id)}
                      title="Delete message"
                      className="flex h-10 w-10 items-center justify-center rounded-xl bg-rose-50 text-rose-600 transition hover:bg-rose-100"
                    >
                      <FiTrash2 />
                    </button>
                  </div>

                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default AdminContactMessages;
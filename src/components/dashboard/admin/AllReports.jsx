
"use client";

import { useEffect, useState } from "react";
import { Input, Table } from "@heroui/react";

const SERVER_URL = process.env.NEXT_PUBLIC_SERVER_URL;

export default function AllReports() {
  const [reports, setReports] = useState([]);
  const [categories, setCategories] = useState([]);
  const [departments, setDepartments] = useState([]);
  const [authorities, setAuthorities] = useState([]);

  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState("");
  const [department, setDepartment] = useState("");
  const [authority, setAuthority] = useState("");
  const [status, setStatus] = useState("");

  useEffect(() => {
    const fetchData = async () => {
      try {
        const [reportsRes, categoriesRes, departmentsRes, authoritiesRes] =
          await Promise.all([
            fetch(`${SERVER_URL}/reports`),
            fetch(`${SERVER_URL}/problemCategories`),
            fetch(`${SERVER_URL}/departments`),
            fetch(`${SERVER_URL}/authorities`),
          ]);

        const [reportsData, categoriesData, departmentsData, authoritiesData] =
          await Promise.all([
            reportsRes.json(),
            categoriesRes.json(),
            departmentsRes.json(),
            authoritiesRes.json(),
          ]);

        setReports(reportsData);
        setCategories(categoriesData);
        setDepartments(departmentsData);
        setAuthorities(authoritiesData);
      } catch (error) {
        console.error(error);
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, []);

  const getCategory = (report) =>
    categories.find((cat) => cat._id === report.category?.id);

  const filteredReports = reports.filter((report) => {
    const category = getCategory(report);

    const matchesSearch =
      report.title?.toLowerCase().includes(search.toLowerCase()) ||
      report.userName?.toLowerCase().includes(search.toLowerCase());

    const matchesDepartment =
      !department || category?.departmentId === department;

    const matchesAuthority =
      !authority || category?.authorityId === authority;

    const matchesStatus =
      !status || report.status === status;

    return (
      matchesSearch &&
      matchesDepartment &&
      matchesAuthority &&
      matchesStatus
    );
  });

  return (
    <div className="bg-white rounded-xl border border-gray-100 shadow-sm p-5">
      <div className="flex flex-col lg:flex-row gap-3 mb-5">
        <Input
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          placeholder="Search issue or reporter..."
          size="sm"
          className="lg:max-w-xs"
        />

        <select
          value={department}
          onChange={(e) => setDepartment(e.target.value)}
          className="h-9 lg:w-48 rounded-lg border border-gray-200 bg-white px-3 text-sm text-gray-700 outline-none focus:border-[#11382B]"
        >
          <option value="">All Departments</option>

          {departments.map((dept) => (
            <option key={dept._id} value={dept._id}>
              {dept.departmentName}
            </option>
          ))}
        </select>

        <select
          value={authority}
          onChange={(e) => setAuthority(e.target.value)}
          className="h-9 lg:w-48 rounded-lg border border-gray-200 bg-white px-3 text-sm text-gray-700 outline-none focus:border-[#11382B]"
        >
          <option value="">All Authorities</option>

          {authorities.map((item) => (
            <option key={item._id} value={item._id}>
              {item.authorityName}
            </option>
          ))}
        </select>

        <select
          value={status}
          onChange={(e) => setStatus(e.target.value)}
          className="h-9 lg:w-40 rounded-lg border border-gray-200 bg-white px-3 text-sm text-gray-700 outline-none focus:border-[#11382B]"
        >
          <option value="">All Status</option>
          <option value="pending">Pending</option>
          <option value="under-review">Under Review</option>
          <option value="in-progress">In Progress</option>
          <option value="resolved">Resolved</option>
          <option value="rejected">Rejected</option>
        </select>
      </div>

      <Table>
        <Table.ScrollContainer>
          <Table.Content
            aria-label="Issue reports"
            className="min-w-[1100px]"
          >
            <Table.Header>
              <Table.Column isRowHeader>Issue</Table.Column>
              <Table.Column>Category</Table.Column>
              <Table.Column>Department</Table.Column>
              <Table.Column>Authority</Table.Column>
              <Table.Column>Reported By</Table.Column>
              <Table.Column>Status</Table.Column>
              <Table.Column>Date</Table.Column>
            </Table.Header>

            <Table.Body
              isLoading={loading}
              items={filteredReports}
              emptyContent="No reports found"
            >
              {(report) => {
                const category = getCategory(report);

                return (
                  <Table.Row key={report._id}>
                    <Table.Cell>
                      <div>
                        <p className="font-medium text-[#11382B]">
                          {report.title}
                        </p>
                        <p className="text-xs text-gray-400">
                          {report._id}
                        </p>
                      </div>
                    </Table.Cell>

                    <Table.Cell>
                      {category?.categoryName || report.category?.name || "-"}
                    </Table.Cell>

                    <Table.Cell>
                      {category?.departmentName || "-"}
                    </Table.Cell>

                    <Table.Cell>
                      {category?.authorityName || "-"}
                    </Table.Cell>

                    <Table.Cell>
                      {report.userName || "-"}
                    </Table.Cell>

                    <Table.Cell>
                      <span className="px-2.5 py-1 rounded-full text-xs font-medium bg-gray-100 text-gray-700">
                        {report.status}
                      </span>
                    </Table.Cell>

                    <Table.Cell>
                      {new Date(report.createdAt).toLocaleDateString()}
                    </Table.Cell>
                  </Table.Row>
                );
              }}
            </Table.Body>
          </Table.Content>
        </Table.ScrollContainer>
      </Table>
    </div>
  );
}

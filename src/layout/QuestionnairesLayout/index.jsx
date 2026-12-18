import React, { Suspense } from "react";
import { Layout } from "antd";
import { Outlet } from "react-router-dom";
import Loading from "../../components/Loading";
import QuestionnairesSidebar from "../QuestionnairesSidebar";
import style from "./index.module.scss";
const { Content } = Layout;

const QuestionnairesLayout = ({ allowed }) => {
  return (
    <Layout className={style.layout}>
      <QuestionnairesSidebar allowed={allowed} />
      <Content className={style.content}>
        {/* questionnaire pages load the first time they are opened */}
        <Suspense fallback={<Loading />}>
          <Outlet />
        </Suspense>
      </Content>
    </Layout>
  );
};

export default QuestionnairesLayout;

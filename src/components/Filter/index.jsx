import React, { useEffect, useRef, useState } from "react";
import {
  Dropdown,
  Menu,
  Form,
  Select as AntdSelect,
  DatePicker,
  TreeSelect,
} from "antd";
import style from "./index.module.scss";
import { FilterIcon } from "../../assets/icons";
import Select from "../Select";
import Input from "../Input";
import Button from "../Button";
import text from "../../translations/index.json";
import { useLang } from "../../hooks/useLang";

const { Option } = AntdSelect;
const { RangePicker } = DatePicker;

const Filter = ({
  columns,
  selectedColumns,
  setQuery,
  disabledElementCount,
  setPage,
  setSelectedTopic,
}) => {
  const lang = useLang();
  const c = text?.[lang]?.pages?.common;
  const [filterForm] = Form.useForm();
  const [visible, setVisible] = useState(false);

  const handleOpenChange = (isOpen) => {
    setVisible(isOpen);
  };

  const formatDate = (day, month, year) => {
    const formattedDay = String(day).padStart(2, "0");
    const formattedMonth = String(month).padStart(2, "0");
    return `${formattedDay}.${formattedMonth}.${year}`;
  };

  // ✅ detect dayjs/moment-like objects
  const isDateLike = (v) => {
    if (!v) return false;
    if (typeof v?.isValid === "function" && v.isValid()) return true; // dayjs/moment
    if (
      typeof v?.date === "function" &&
      typeof v?.month === "function" &&
      typeof v?.year === "function"
    )
      return true; // fallback
    return false;
  };

  // ✅ only treat [start,end] as date range if both are date-like
  const isDateRange = (v) =>
    Array.isArray(v) && v.length === 2 && isDateLike(v[0]) && isDateLike(v[1]);

  const handleFinish = (values) => {
    const formattedValues = { ...values };

    Object.keys(values).forEach((key) => {
      const val = values[key];

      // ✅ only format RangePicker values, ignore multi-select arrays
      if (isDateRange(val)) {
        const [start, end] = val;

        // Prefer .format if available (dayjs/moment), else manual
        const formattedStart =
          typeof start?.format === "function"
            ? start.format("DD.MM.YYYY")
            : formatDate(start.date(), start.month() + 1, start.year());

        const formattedEnd =
          typeof end?.format === "function"
            ? end.format("DD.MM.YYYY")
            : formatDate(end.date(), end.month() + 1, end.year());

        formattedValues[key] = `${formattedStart} - ${formattedEnd}`;
      }
    });

    setQuery(formattedValues);
    setVisible(false);
  };

  // Filter the columns based on selectedColumns, filterDisable, and filter status
  const filteredColumns = columns.filter(
    (col) =>
      (selectedColumns.includes(col.dataIndex) &&
        col.filter !== false &&
        col.filterDisable !== true) ||
      col.dataIndex === "filterOnly"
  );

  // ✅ same matching as Select's search (case/diacritic-insensitive, az letters)
  const normalizeAz = (str) =>
    str
      .replace(/I/g, "i")
      .toLocaleLowerCase("az")
      .normalize("NFD")
      .replace(/[̀-ͯ]/g, "")
      .replace(/ç/g, "c")
      .replace(/ş/g, "s")
      .replace(/ğ/g, "g")
      .replace(/ü/g, "u")
      .replace(/ö/g, "o")
      .replace(/ə/g, "e");

  const getFieldName = (col) => (col.queryName ? col.queryName : col.dataIndex);

  // ✅ dependent selects: a column with `dependsOn: "<parent field name>"`
  // stays disabled until the parent has a value, and is cleared when it changes
  const watchedValues = Form.useWatch([], filterForm);
  const formValues = watchedValues || {};

  // ✅ `onFilterChange(value)` fires whenever a column's form value changes,
  // whether by user input, Clear (resetFields) or setFieldsValue
  const prevValuesRef = useRef({});
  useEffect(() => {
    const values = watchedValues || {};
    columns.forEach((col) => {
      if (!col.onFilterChange) return;
      const name = getFieldName(col);
      if (values[name] !== prevValuesRef.current[name]) {
        col.onFilterChange(values[name]);
      }
    });
    prevValuesRef.current = values;
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [watchedValues]);

  const isEmptyValue = (v) =>
    v === undefined ||
    v === null ||
    v === "" ||
    (Array.isArray(v) && v.length === 0);

  const clearDependents = (parentName) => {
    columns
      .filter((dep) => dep.dependsOn === parentName)
      .forEach((dep) => {
        const depName = getFieldName(dep);
        filterForm.setFieldValue(depName, undefined);
        clearDependents(depName);
      });
  };

  const getGrid = () => {
    const elementCount = selectedColumns.length - disabledElementCount;
    if (elementCount >= 5) return style.grid5;
    if (elementCount === 4) return style.grid4;
    if (elementCount === 3) return style.grid3;
    if (elementCount === 2) return style.grid2;
    if (elementCount === 1) return style.grid1;
  };

  const menu = (
    <Menu className={style.menu}>
      <div className="filter">
        <Form
          onFinish={handleFinish}
          form={filterForm}
          layout="vertical"
          className={`${style.form} ${getGrid()}`}>
          {[
            ...filteredColumns.filter((col) => !col.isDouble),
            ...filteredColumns.filter((col) => col.isDouble),
          ].map((col) => {
            if (col.showCheckbox === false) return null;

            const gridSpanClass = col.isDouble
              ? style.doubleGrid
              : style.singleGrid;

            if (col.type === "select") {
              return (
                <Form.Item
                  key={col.dataIndex}
                  label={col.title}
                  name={getFieldName(col)}
                  className={gridSpanClass}>
                  <Select
                    size="sm"
                    style={{ height: "32px" }}
                    disabled={
                      !!col.dependsOn && isEmptyValue(formValues[col.dependsOn])
                    }
                    onChange={(value) => {
                      if (
                        col.dataIndex === "topic" ||
                        col.dataIndex === "contractTypeId" ||
                        col.dataIndex === "contractType"
                      ) {
                        setSelectedTopic(value);
                      }
                      clearDependents(getFieldName(col));
                    }}
                    mode={col.selectType === "multiple" ? "multiple" : "single"}
                    optionFilterProp="label">
                    <Option value=""></Option>
                    {(col?.selectData || []).map((option, i) => {
                      const isIdArray = Array.isArray(option.id);
                      // ✅ children must be a single string for Select's search filter
                      const vehicleInfo =
                        option?.registrationNumber &&
                        option?.brandId?.text &&
                        option?.modelId?.text
                          ? ` [${option.registrationNumber}] ${option.brandId.text} ${option.modelId.text}`
                          : "";
                      const optionText = `${option.name ?? ""} ${
                        option.surname ?? ""
                      } ${option.text ?? ""}${vehicleInfo}`
                        .replace(/\s+/g, " ")
                        .trim();
                      return (
                        <Option
                          key={i}
                          value={
                            isIdArray ? JSON.stringify(option.id) : option.id
                          }
                          label={optionText}>
                          {optionText}
                        </Option>
                      );
                    })}
                  </Select>
                </Form.Item>
              );
            }

            if (col.type === "date") {
              return (
                <Form.Item
                  key={col.dataIndex}
                  label={col.title}
                  name={col.queryName ? col.queryName : col.dataIndex}
                  className={gridSpanClass}>
                  <RangePicker format="DD.MM.YYYY" placeholder="" />
                </Form.Item>
              );
            }

            if (col.type === "recursive") {
              return (
                <Form.Item
                  key={col.dataIndex}
                  label={col.title}
                  name={col.queryName ? col.queryName : col.dataIndex}
                  className={gridSpanClass}>
                  <TreeSelect
                    showSearch
                    treeNodeFilterProp="title"
                    filterTreeNode={(input, node) =>
                      typeof node?.title === "string" &&
                      normalizeAz(node.title).includes(normalizeAz(input))
                    }
                    popupMatchSelectWidth={false}
                    allowClear
                    treeDefaultExpandAll
                    treeData={col.selectData}
                  />
                </Form.Item>
              );
            }

            return (
              <Form.Item
                key={col.dataIndex}
                label={col.title}
                name={col.queryName ? col.queryName : col.dataIndex}
                className={gridSpanClass}>
                <Input size="sm" />
              </Form.Item>
            );
          })}
        </Form>

        <div className={style.buttons}>
          <Button onClick={() => filterForm.resetFields()} color="white">
            {c?.clear}
          </Button>
          <Button
            onClick={() => {
              setPage(1);
              filterForm.submit();
              setVisible(false);
            }}>
            {c?.search}
          </Button>
        </div>
      </div>
    </Menu>
  );

  return (
    <Dropdown
      overlay={menu}
      trigger={["click"]}
      open={visible}
      onOpenChange={handleOpenChange}>
      <Button color="white">
        <FilterIcon />
      </Button>
    </Dropdown>
  );
};

export default Filter;

/* eslint-disable  @typescript-eslint/explicit-module-boundary-types */
import { createSelector } from "@reduxjs/toolkit";
import { map, pipe, groupBy, toPairs, slice, sort } from "ramda";
import moment from "moment";

import { emissions, recurringEmissions } from "ducks";
import { Emission } from "interfaces";
import { calculation, ui } from "utils";

interface EmissionListItem extends Emission {
  title: string;
  co2value: number;
  iconName: string;
  onPress: () => void;
}

const getEmissionListItem = (item: Emission) => {
  const emissionItem: EmissionListItem = {
    ...item,
    title: ui.getTranslationEmissionModelType(item.emissionModelType),
    co2value: calculation.getC02ValueFromEmission(item),
    iconName: ui.getIconFromModelType(item.emissionModelType),
    onPress: () => null,
  };

  return emissionItem;
};

const getStartOfMonth = (time) => moment(time).startOf("month").format();

const groupByMonth = groupBy((item: EmissionListItem) => getStartOfMonth(item.creationDate));

const getLatest = (data = []) => slice(0, 3, data);

const dateObjMap = map(([date, data]) => ({
  date: date,
  data: getLatest(data),
}));

/* moment().utc().toISOString() gives "YYYY-MM-DDTHH:mm:ss.sssZ" */
const filterByMostRecent = (array: [EmissionListItem]) =>
  sort((a, b) => +new Date(b.creationDate) - +new Date(a.creationDate), array);

const getEmissions = createSelector(
  emissions.selectors.getAllEmissions,
  pipe(map(getEmissionListItem), filterByMostRecent, groupByMonth, toPairs, dateObjMap)
);

const getRecurringEmisions = createSelector(
  recurringEmissions.selectors.getAllRecurringEmissions,
  pipe(map(getEmissionListItem), filterByMostRecent, getLatest)
);

export default {
  getEmissions,
  getEmissionListItem,
  getRecurringEmisions,
};

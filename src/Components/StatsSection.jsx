import React from "react";
import CountUp from "react-countup";
import { BiWorld } from "react-icons/bi";
import { CiBoxes } from "react-icons/ci";
import { FaBox, FaRegStar } from "react-icons/fa";
import { MdOutlineNotificationsActive } from "react-icons/md";

const StatsSection = () => {
  return (
    <div>
      <div className="stats w-full mt-12">
        <div className="stat">
          <div className="stat-figure text-primary hidden md:block">
            <CiBoxes size={30} />
          </div>
          <div className="stat-title font-semibold">
            Subscription Boxes Sent
          </div>
          <div className="stat-value">
            <CountUp end={25000} duration={2.75} suffix="+"></CountUp>
          </div>
          <div className="stat-desc">Total boxes shipped to date</div>
        </div>

        <div className="stat">
          <div className="stat-figure text-primary hidden md:block">
            <MdOutlineNotificationsActive size={30} />
          </div>
          <div className="stat-title font-semibold">Active Subscribers</div>
          <div className="stat-value">
            <CountUp end={10000} duration={2.75} suffix="+"></CountUp>
          </div>
          <div className="stat-desc">Current users across all plans</div>
        </div>

        <div className="stat">
          <div className="stat-figure text-primary hidden md:block">
            <FaRegStar size={30} />
          </div>
          <div className="stat-title font-semibold">Average Rating</div>
          <div className="stat-value">
            <CountUp
              end={4.8}
              duration={2.75}
              decimals={1}
              decimal="."
            ></CountUp>
          </div>
          <div className="stat-desc">Based on verified customer reviews</div>
        </div>

        <div className="stat">
          <div className="stat-figure text-primary hidden md:block">
            <BiWorld size={30} />
          </div>
          <div className="stat-title font-semibold">
            {" "}
            Countries Delivered To
          </div>
          <div className="stat-value">
            <CountUp start={0} end={30} duration={3} suffix="+"></CountUp>
          </div>
          <div className="stat-desc">Shows international reach</div>
        </div>
      </div>
    </div>
  );
};

export default StatsSection;

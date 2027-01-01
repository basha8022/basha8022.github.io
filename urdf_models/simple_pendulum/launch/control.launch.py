import os

from ament_index_python.packages import get_package_share_directory
from launch import LaunchDescription
from launch.actions import DeclareLaunchArgument
from launch.conditions import IfCondition
from launch.substitutions import Command, LaunchConfiguration
from launch_ros.actions import Node
from launch_ros.parameter_descriptions import ParameterValue


def generate_launch_description():
    pkg = get_package_share_directory("simple_pendulum_description")
    xacro_file = os.path.join(pkg, "urdf", "simple_pendulum_description_control.urdf.xacro")
    controllers = os.path.join(pkg, "config", "ros2_controllers.yaml")
    rviz = os.path.join(pkg, "rviz", "simple_pendulum_description.rviz")
    plugin = LaunchConfiguration("plugin")
    robot_description = {"robot_description": ParameterValue(
        Command(["xacro ", xacro_file, " plugin:=", plugin]), value_type=str)}
    spawners = [
        Node(package="controller_manager", executable="spawner",
             arguments=[c, "--controller-manager", "/controller_manager"])
        for c in ["joint_state_broadcaster", "joint_trajectory_controller"]
    ]
    return LaunchDescription([
        DeclareLaunchArgument(
            "plugin", default_value="mock_components/GenericSystem",
            description="ros2_control hardware interface"),
        DeclareLaunchArgument("rviz", default_value="true"),
        Node(
            package="robot_state_publisher",
            executable="robot_state_publisher",
            output="screen",
            parameters=[robot_description],
        ),
        Node(
            package="controller_manager",
            executable="ros2_control_node",
            output="screen",
            # Humble reads the description from this parameter; Jazzy from
            # its ~/robot_description topic, which robot_state_publisher
            # publishes as /robot_description
            parameters=[robot_description, controllers],
            remappings=[("~/robot_description", "/robot_description")],
        ),
        *spawners,
        Node(
            package="rviz2",
            executable="rviz2",
            output="screen",
            arguments=["-d", rviz],
            condition=IfCondition(LaunchConfiguration("rviz")),
        ),
    ])

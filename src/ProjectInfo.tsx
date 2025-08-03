import { Table, Tag, Typography, Button, Space } from 'antd'
import type { ColumnsType } from 'antd/es/table'

const { Title } = Typography

interface ProjectData {
  key: string
  name: string
  chain_info: string
  agent: string
  company_name: string
  type: 'customer' | 'supplier'
  stage: number
}

function ProjectInfo() {
  // Mock数据
  const mockData: ProjectData[] = [
    {
      key: '1',
      name: '智能制造系统项目',
      chain_info: '生产链-制造环节',
      agent: '张三',
      company_name: '科技制造有限公司',
      type: 'customer',
      stage: 3
    },
    {
      key: '2',
      name: '供应链管理系统',
      chain_info: '物流链-配送环节',
      agent: '李四',
      company_name: '物流科技股份公司',
      type: 'supplier',
      stage: 1
    },
    {
      key: '3',
      name: '数字化转型咨询',
      chain_info: '服务链-咨询环节',
      agent: '王五',
      company_name: '数字咨询集团',
      type: 'customer',
      stage: 5
    },
    {
      key: '4',
      name: '原材料采购系统',
      chain_info: '采购链-原料环节',
      agent: '赵六',
      company_name: '原料供应商联盟',
      type: 'supplier',
      stage: 2
    },
    {
      key: '5',
      name: '质量管理平台',
      chain_info: '质控链-检测环节',
      agent: '孙七',
      company_name: '质量检测技术公司',
      type: 'customer',
      stage: 4
    }
  ]

  const columns: ColumnsType<ProjectData> = [
    {
      title: '项目名称',
      dataIndex: 'name',
      key: 'name',
      width: 200,
      render: (text: string) => <strong>{text}</strong>
    },
    {
      title: '项目链条',
      dataIndex: 'chain_info',
      key: 'chain_info',
      width: 150
    },
    {
      title: '经办人',
      dataIndex: 'agent',
      key: 'agent',
      width: 100
    },
    {
      title: '企业名称',
      dataIndex: 'company_name',
      key: 'company_name',
      width: 200
    },
    {
      title: '项目类型',
      dataIndex: 'type',
      key: 'type',
      width: 100,
      render: (type: 'customer' | 'supplier') => (
        <Tag color={type === 'customer' ? 'blue' : 'green'}>
          {type === 'customer' ? '客户' : '供应商'}
        </Tag>
      )
    },
    {
      title: '进度',
      dataIndex: 'stage',
      key: 'stage',
      width: 120,
      render: (stage: number) => {
        const getStageInfo = (stage: number) => {
          const stages = [
            { text: '未开始', color: 'default' },
            { text: '初始评级阶段', color: 'processing' },
            { text: '授信指标处理阶段', color: 'processing' },
            { text: '业务领导复核阶段', color: 'warning' },
            { text: '部门复核阶段', color: 'warning' },
            { text: '跟踪评价阶段', color: 'warning' },
            { text: '已完成', color: 'success' }
          ]
          return stages[stage] || { text: '未知', color: 'error' }
        }
        
        const stageInfo = getStageInfo(stage)
        return <Tag color={stageInfo.color}>{stageInfo.text}</Tag>
      }
    },
    {
      title: '操作',
      key: 'action',
      width: 150,
      fixed: 'right',
      render: (_, record: ProjectData) => (
        <Space size="small">
          <Button 
            type="primary" 
            size="small"
            onClick={() => handleView(record)}
          >
            查看
          </Button>
          <Button 
            type="default" 
            size="small"
            onClick={() => handleEvaluate(record)}
          >
            评估
          </Button>
        </Space>
      )
    }
  ]

  // 处理查看操作
  const handleView = (record: ProjectData) => {
    console.log('查看项目:', record)
    // 这里可以添加查看项目详情的逻辑
  }

  // 处理评估操作
  const handleEvaluate = (record: ProjectData) => {
    console.log('评估项目:', record)
    // 这里可以添加评估项目的逻辑
  }

  return (
    <>
      <Title level={2}>项目管理系统</Title>
      <Table 
        columns={columns} 
        dataSource={mockData}
        pagination={{
          pageSize: 10,
          showSizeChanger: true,
          showQuickJumper: true,
          showTotal: (total, range) => 
            `第 ${range[0]}-${range[1]} 条，共 ${total} 条数据`
        }}
        scroll={{ x: 'max-content' }}
        bordered
        size="middle"
      />
    </>
  )
}

export default ProjectInfo

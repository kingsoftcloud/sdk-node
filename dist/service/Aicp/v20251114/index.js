"use strict";

function _defineProperty(e, r, t) { return (r = _toPropertyKey(r)) in e ? Object.defineProperty(e, r, { value: t, enumerable: !0, configurable: !0, writable: !0 }) : e[r] = t, e; }
function _toPropertyKey(t) { var i = _toPrimitive(t, "string"); return "symbol" == typeof i ? i : i + ""; }
function _toPrimitive(t, r) { if ("object" != typeof t || !t) return t; var e = t[Symbol.toPrimitive]; if (void 0 !== e) { var i = e.call(t, r || "default"); if ("object" != typeof i) return i; throw new TypeError("@@toPrimitive must return a primitive value."); } return ("string" === r ? String : Number)(t); }
const BaseClient = require("../../../base/BaseClient.js");
module.exports = class Client extends BaseClient {
  constructor(...args) {
    super(...args);
    _defineProperty(this, "_baseConfig", {
      protocol: "http://",
      endpoint: "aicp.api.ksyun.com",
      config: {
        timeout: 60,
        //设置timeout
        headers: {
          Accept: "application/json"
        },
        credentials: {
          region: "cn-shanghai-3",
          service: "aicp"
        }
      }
    });
    _defineProperty(this, "_apiList", {
      DescribeKnowledgeBaseModels: {
        url: "/",
        method: "POST",
        responseMode: 0,
        config: {
          query: {
            Version: "2025-11-14",
            Action: "DescribeKnowledgeBaseModels"
          },
          headers: {
            "Content-Type": "application/json"
          }
        },
        paramsType: {
          ModelType: "String"
        }
      },
      ActivateKnowledgeBaseService: {
        url: "/",
        method: "POST",
        responseMode: 0,
        config: {
          query: {
            Version: "2025-11-14",
            Action: "ActivateKnowledgeBaseService"
          },
          headers: {
            "Content-Type": "application/json"
          }
        },
        paramsType: {}
      },
      RetrieveKnowledge: {
        url: "/",
        method: "POST",
        responseMode: 0,
        config: {
          query: {
            Version: "2025-11-14",
            Action: "RetrieveKnowledge"
          },
          headers: {
            "Content-Type": "application/json"
          }
        },
        paramsType: {
          DatasetId: "String",
          Query: "String",
          RetrievalModel: "Object"
        }
      },
      DescribeChunk: {
        url: "/",
        method: "POST",
        responseMode: 0,
        config: {
          query: {
            Version: "2025-11-14",
            Action: "DescribeChunk"
          },
          headers: {
            "Content-Type": "application/json"
          }
        },
        paramsType: {
          DatasetId: "String",
          DocumentId: "String"
        }
      },
      BatchDisplayStatus: {
        url: "/",
        method: "POST",
        responseMode: 0,
        config: {
          query: {
            Version: "2025-11-14",
            Action: "BatchDisplayStatus"
          },
          headers: {
            "Content-Type": "application/json"
          }
        },
        paramsType: {
          DatasetId: "String",
          DocumentIds: "Array"
        }
      },
      DisplayStatus: {
        url: "/",
        method: "POST",
        responseMode: 0,
        config: {
          query: {
            Version: "2025-11-14",
            Action: "DisplayStatus"
          },
          headers: {
            "Content-Type": "application/json"
          }
        },
        paramsType: {
          DatasetId: "String",
          DocumentId: "String"
        }
      },
      IndexingStatus: {
        url: "/",
        method: "POST",
        responseMode: 0,
        config: {
          query: {
            Version: "2025-11-14",
            Action: "IndexingStatus"
          },
          headers: {
            "Content-Type": "application/json"
          }
        },
        paramsType: {
          DatasetId: "String",
          Batch: "String"
        }
      },
      DeleteDocument: {
        url: "/",
        method: "POST",
        responseMode: 0,
        config: {
          query: {
            Version: "2025-11-14",
            Action: "DeleteDocument"
          },
          headers: {
            "Content-Type": "application/json"
          }
        },
        paramsType: {
          DatasetId: "String",
          DocumentId: "String"
        }
      },
      DescribeDocument: {
        url: "/",
        method: "POST",
        responseMode: 0,
        config: {
          query: {
            Version: "2025-11-14",
            Action: "DescribeDocument"
          },
          headers: {
            "Content-Type": "application/json"
          }
        },
        paramsType: {
          DatasetId: "String",
          DocumentId: "String",
          Metadata: "String"
        }
      },
      DescribeDocuments: {
        url: "/",
        method: "POST",
        responseMode: 0,
        config: {
          query: {
            Version: "2025-11-14",
            Action: "DescribeDocuments"
          },
          headers: {
            "Content-Type": "application/json"
          }
        },
        paramsType: {
          DatasetId: "String",
          Keyword: "String",
          Page: "Int",
          Limit: "Int"
        }
      },
      ImportDocuments: {
        url: "/",
        method: "POST",
        responseMode: 0,
        config: {
          query: {
            Version: "2025-11-14",
            Action: "ImportDocuments"
          },
          headers: {
            "Content-Type": "application/json"
          }
        },
        paramsType: {
          DatasetId: "String",
          Data: "Object",
          AddType: "String",
          Ks3Path: "Array",
          SecurityProcessingEnabled: "Boolean"
        }
      },
      DeleteKnowledgeBase: {
        url: "/",
        method: "POST",
        responseMode: 0,
        config: {
          query: {
            Version: "2025-11-14",
            Action: "DeleteKnowledgeBase"
          },
          headers: {
            "Content-Type": "application/json"
          }
        },
        paramsType: {
          DatasetId: "String"
        }
      },
      ModifyKnowledgeBase: {
        url: "/",
        method: "POST",
        responseMode: 0,
        config: {
          query: {
            Version: "2025-11-14",
            Action: "ModifyKnowledgeBase"
          },
          headers: {
            "Content-Type": "application/json"
          }
        },
        paramsType: {
          DatasetId: "String",
          Name: "String",
          IndexingTechnique: "String",
          EmbeddingModelProvider: "String",
          EmbeddingModel: "String",
          RetrievalModel: "Object",
          ComputeUnit: "Int"
        }
      },
      DescribeKnowledgeBase: {
        url: "/",
        method: "POST",
        responseMode: 0,
        config: {
          query: {
            Version: "2025-11-14",
            Action: "DescribeKnowledgeBase"
          },
          headers: {
            "Content-Type": "application/json"
          }
        },
        paramsType: {
          DatasetId: "String"
        }
      },
      DescribeKnowledgeBases: {
        url: "/",
        method: "POST",
        responseMode: 0,
        config: {
          query: {
            Version: "2025-11-14",
            Action: "DescribeKnowledgeBases"
          },
          headers: {
            "Content-Type": "application/json"
          }
        },
        paramsType: {
          Page: "Int",
          Limit: "Int",
          Keyword: "String"
        }
      },
      CreateKnowledgeBase: {
        url: "/",
        method: "POST",
        responseMode: 0,
        config: {
          query: {
            Version: "2025-11-14",
            Action: "CreateKnowledgeBase"
          },
          headers: {
            "Content-Type": "application/json"
          }
        },
        paramsType: {
          Name: "String",
          IndexingTechnique: "String",
          RetrievalModel: "Object",
          ComputeUnit: "Int",
          ProjectId: "String",
          ChargeType: "String"
        }
      },
      CreateMemorySdk: {
        url: "/",
        method: "POST",
        responseMode: 0,
        config: {
          query: {
            Version: "2025-11-14",
            Action: "CreateMemorySdk"
          },
          headers: {
            "Content-Type": "application/json"
          }
        },
        paramsType: {
          AgentId: "String",
          SessionId: "String",
          SceneId: "String",
          DataType: "String",
          Data: "Object",
          AgentUserId: "String",
          MemoryCollectionId: "String",
          Flush: "Boolean"
        }
      },
      QueryMemorySdk: {
        url: "/",
        method: "POST",
        responseMode: 0,
        config: {
          query: {
            Version: "2025-11-14",
            Action: "QueryMemorySdk"
          },
          headers: {
            "Content-Type": "application/json"
          }
        },
        paramsType: {
          Query: "String",
          SceneId: "String",
          OccurredAfter: "Long",
          OccurredBefore: "Long",
          Mode: "String",
          ReturnCitations: "Boolean",
          Limit: "Int",
          SceneIds: "Array",
          MemoryCollectionId: "String",
          AgentUserId: "String"
        }
      },
      CreateMemoryCollection: {
        url: "/",
        method: "GET",
        responseMode: 0,
        config: {
          query: {
            Version: "2025-11-14",
            Action: "CreateMemoryCollection"
          },
          headers: {
            "Content-Type": "application/json"
          }
        },
        paramsType: {
          Name: "String",
          Description: "String",
          LongTermConfiguration: "Object",
          MemoryType: "String",
          ProjectId: "String",
          ChargeType: "String"
        }
      },
      GetMemoryCollection: {
        url: "/",
        method: "GET",
        responseMode: 0,
        config: {
          query: {
            Version: "2025-11-14",
            Action: "GetMemoryCollection"
          },
          headers: {
            "Content-Type": "application/json"
          }
        },
        paramsType: {
          MemoryCollectionId: "String"
        }
      },
      ListMemoryCollections: {
        url: "/",
        method: "GET",
        responseMode: 0,
        config: {
          query: {
            Version: "2025-11-14",
            Action: "ListMemoryCollections"
          },
          headers: {
            "Content-Type": "application/json"
          }
        },
        paramsType: {
          CreateTimeAfter: "Long",
          CreateTimeBefore: "Long",
          UpdateTimeAfter: "Long",
          UpdateTimeBefore: "Long",
          MemoryCollectionId: "String",
          Name: "String",
          NameKeyword: "String",
          Status: "String",
          Marker: "Long",
          MaxResults: "Long"
        }
      },
      DeleteMemoryCollection: {
        url: "/",
        method: "GET",
        responseMode: 0,
        config: {
          query: {
            Version: "2025-11-14",
            Action: "DeleteMemoryCollection"
          },
          headers: {
            "Content-Type": "application/json"
          }
        },
        paramsType: {
          MemoryCollectionId: "String"
        }
      },
      GetMemoryBaseService: {
        url: "/",
        method: "GET",
        responseMode: 0,
        config: {
          query: {
            Version: "2025-11-14",
            Action: "GetMemoryBaseService"
          },
          headers: {
            "Content-Type": "application/json"
          }
        },
        paramsType: {}
      },
      ActivateMemoryBaseService: {
        url: "/",
        method: "POST",
        responseMode: 0,
        config: {
          query: {
            Version: "2025-11-14",
            Action: "ActivateMemoryBaseService"
          },
          headers: {
            "Content-Type": "application/json"
          }
        },
        paramsType: {}
      },
      UpdateMemoryCollection: {
        url: "/",
        method: "GET",
        responseMode: 0,
        config: {
          query: {
            Version: "2025-11-14",
            Action: "UpdateMemoryCollection"
          },
          headers: {
            "Content-Type": "application/json"
          }
        },
        paramsType: {
          MemoryCollectionId: "String",
          Description: "String",
          Name: "String",
          LongTermConfiguration: "Object"
        }
      },
      DeleteMcpServer: {
        url: "/",
        method: "POST",
        responseMode: 0,
        config: {
          query: {
            Version: "2025-11-14",
            Action: "DeleteMcpServer"
          },
          headers: {
            "Content-Type": "application/json"
          }
        },
        paramsType: {
          McpServerId: "String"
        }
      },
      ModifyMcpServer: {
        url: "/",
        method: "POST",
        responseMode: 0,
        config: {
          query: {
            Version: "2025-11-14",
            Action: "ModifyMcpServer"
          },
          headers: {
            "Content-Type": "application/json"
          }
        },
        paramsType: {
          McpServerId: "String",
          McpServerName: "String",
          Description: "String",
          Introduction: "String",
          OutboundAuthFieldValue: "String",
          HttpApiConfig: "String",
          HttpApiConfigUpdateType: "String"
        }
      },
      CreateMcpServer: {
        url: "/",
        method: "POST",
        responseMode: 0,
        config: {
          query: {
            Version: "2025-11-14",
            Action: "CreateMcpServer"
          },
          headers: {
            "Content-Type": "application/json"
          }
        },
        paramsType: {
          McpServerName: "String",
          McpServerNameEn: "String",
          Description: "String",
          Introduction: "String",
          ServiceProtocol: "String",
          BackendServiceUrl: "String",
          AllowCustomAuth: "Boolean",
          ServiceCustomHeaders: "String",
          OutboundAuthLocation: "String",
          OutboundAuthFieldName: "String",
          OutboundAuthFieldValue: "String",
          McpRuntimeConfig: "Object",
          HttpApiConfig: "String",
          McpType: "String",
          AccessType: "String",
          NetworkConfig: "Object"
        }
      },
      DescribeMcpServers: {
        url: "/",
        method: "GET",
        responseMode: 0,
        config: {
          query: {
            Version: "2025-11-14",
            Action: "DescribeMcpServers"
          },
          headers: {
            "Content-Type": "application/x-www-form-urlencoded"
          }
        },
        paramsType: {
          McpServerIds: "Array",
          NameKeyword: "String",
          Region: "String"
        }
      },
      DescribeMcpOfficialServers: {
        url: "/",
        method: "GET",
        responseMode: 0,
        config: {
          query: {
            Version: "2025-11-14",
            Action: "DescribeMcpOfficialServers"
          },
          headers: {
            "Content-Type": "application/x-www-form-urlencoded"
          }
        },
        paramsType: {
          McpServerIds: "Array",
          NameKeyword: "String",
          Region: "String"
        }
      },
      DeactivateMcpOfficialServer: {
        url: "/",
        method: "POST",
        responseMode: 0,
        config: {
          query: {
            Version: "2025-11-14",
            Action: "DeactivateMcpOfficialServer"
          },
          headers: {
            "Content-Type": "application/json"
          }
        },
        paramsType: {
          McpServerId: "String"
        }
      },
      ActivateMcpOfficialServer: {
        url: "/",
        method: "POST",
        responseMode: 0,
        config: {
          query: {
            Version: "2025-11-14",
            Action: "ActivateMcpOfficialServer"
          },
          headers: {
            "Content-Type": "application/json"
          }
        },
        paramsType: {
          McpServerId: "String",
          AuthFieldValue: "String"
        }
      },
      DescribeMcpSquares: {
        url: "/",
        method: "GET",
        responseMode: 0,
        config: {
          query: {
            Version: "2025-11-14",
            Action: "DescribeMcpSquares"
          },
          headers: {
            "Content-Type": "application/x-www-form-urlencoded"
          }
        },
        paramsType: {
          McpServerIds: "Array",
          NameKeyword: "String"
        }
      },
      GetMcpOfficialServerDetail: {
        url: "/",
        method: "GET",
        responseMode: 0,
        config: {
          query: {
            Version: "2025-11-14",
            Action: "GetMcpOfficialServerDetail"
          },
          headers: {
            "Content-Type": "application/x-www-form-urlencoded"
          }
        },
        paramsType: {
          McpServerId: "String"
        }
      },
      GetMcpServerDetail: {
        url: "/",
        method: "GET",
        responseMode: 0,
        config: {
          query: {
            Version: "2025-11-14",
            Action: "GetMcpServerDetail"
          },
          headers: {
            "Content-Type": "application/x-www-form-urlencoded"
          }
        },
        paramsType: {
          McpServerId: "String"
        }
      },
      GetMcpSquareDetail: {
        url: "/",
        method: "GET",
        responseMode: 0,
        config: {
          query: {
            Version: "2025-11-14",
            Action: "GetMcpSquareDetail"
          },
          headers: {
            "Content-Type": "application/x-www-form-urlencoded"
          }
        },
        paramsType: {
          McpServerId: "String"
        }
      },
      ListSessions: {
        url: "/",
        method: "GET",
        responseMode: 0,
        config: {
          query: {
            Version: "2025-11-14",
            Action: "ListSessions"
          },
          headers: {
            "Content-Type": "application/json"
          }
        },
        paramsType: {
          MemoryCollectionId: "String",
          AgentUserId: "String",
          Query: "String",
          Page: "Int",
          PageSize: "Int",
          CreatedAfter: "Int",
          CreatedBefore: "Int"
        }
      },
      AddSession: {
        url: "/",
        method: "GET",
        responseMode: 0,
        config: {
          query: {
            Version: "2025-11-14",
            Action: "AddSession"
          },
          headers: {
            "Content-Type": "application/json"
          }
        },
        paramsType: {}
      },
      QueryMemoryCollectionMetrics: {
        url: "/",
        method: "GET",
        responseMode: 0,
        config: {
          query: {
            Version: "2025-11-14",
            Action: "QueryMemoryCollectionMetrics"
          },
          headers: {
            "Content-Type": "application/json"
          }
        },
        paramsType: {
          MemoryCollectionId: "String",
          StartTime: "Long",
          EndTime: "Long"
        }
      },
      QuerySessionMemories: {
        url: "/",
        method: "GET",
        responseMode: 0,
        config: {
          query: {
            Version: "2025-11-14",
            Action: "QuerySessionMemories"
          },
          headers: {
            "Content-Type": "application/json"
          }
        },
        paramsType: {
          MemoryCollectionId: "String",
          SessionId: "String"
        }
      },
      RetrieveHistories: {
        url: "/",
        method: "POST",
        responseMode: 0,
        config: {
          query: {
            Version: "2025-11-14",
            Action: "RetrieveHistories"
          },
          headers: {
            "Content-Type": "application/json"
          }
        },
        paramsType: {
          DatasetId: "String",
          Page: "Int",
          Limit: "Int"
        }
      },
      ReindexDocuments: {
        url: "/",
        method: "POST",
        responseMode: 0,
        config: {
          query: {
            Version: "2025-11-14",
            Action: "ReindexDocuments"
          },
          headers: {
            "Content-Type": "application/json"
          }
        },
        paramsType: {
          DatasetId: "String",
          DocumentIds: "Array"
        }
      },
      ModifyDocumentStatus: {
        url: "/",
        method: "POST",
        responseMode: 0,
        config: {
          query: {
            Version: "2025-11-14",
            Action: "ModifyDocumentStatus"
          },
          headers: {
            "Content-Type": "application/json"
          }
        },
        paramsType: {
          DatasetId: "String",
          DocumentId: "String",
          Status: "String"
        }
      },
      GetApiDetail: {
        url: "/",
        method: "GET",
        responseMode: 0,
        config: {
          query: {
            Version: "2025-11-14",
            Action: "GetApiDetail"
          },
          headers: {
            "Content-Type": "application/x-www-form-urlencoded"
          }
        },
        paramsType: {
          ApiService: "String",
          ApiName: "String",
          ApiVersion: "String"
        }
      },
      GetApiOverview: {
        url: "/",
        method: "GET",
        responseMode: 0,
        config: {
          query: {
            Version: "2025-11-14",
            Action: "GetApiOverview"
          },
          headers: {
            "Content-Type": "application/x-www-form-urlencoded"
          }
        },
        paramsType: {
          ApiService: "String",
          ApiVersion: "String"
        }
      },
      GetProductList: {
        url: "/",
        method: "GET",
        responseMode: 0,
        config: {
          query: {
            Version: "2025-11-14",
            Action: "GetProductList"
          },
          headers: {
            "Content-Type": "application/x-www-form-urlencoded"
          }
        },
        paramsType: {}
      },
      DescribeMcpRuntimeMetrics: {
        url: "/",
        method: "POST",
        responseMode: 0,
        config: {
          query: {
            Version: "2025-11-14",
            Action: "DescribeMcpRuntimeMetrics"
          },
          headers: {
            "Content-Type": "application/json"
          }
        },
        paramsType: {
          McpServerId: "String",
          StartTime: "Long",
          EndTime: "Long",
          Interval: "Int"
        }
      },
      QueryMcpMetrics: {
        url: "/",
        method: "POST",
        responseMode: 0,
        config: {
          query: {
            Version: "2025-11-14",
            Action: "QueryMcpMetrics"
          },
          headers: {
            "Content-Type": "application/json"
          }
        },
        paramsType: {
          StartTime: "Long",
          EndTime: "Long",
          Interval: "Int",
          McpType: "String",
          McpServerId: "String"
        }
      },
      QueryMemoryCollectionSkills: {
        url: "/",
        method: "GET",
        responseMode: 0,
        config: {
          query: {
            Version: "2025-11-14",
            Action: "QueryMemoryCollectionSkills"
          },
          headers: {
            "Content-Type": "application/json"
          }
        },
        paramsType: {
          MemoryCollectionId: "String"
        }
      },
      DescribeKnowledgeTokenMonitor: {
        url: "/",
        method: "POST",
        responseMode: 0,
        config: {
          query: {
            Version: "2025-11-14",
            Action: "DescribeKnowledgeTokenMonitor"
          },
          headers: {
            "Content-Type": "application/json"
          }
        },
        paramsType: {
          DatasetId: "String",
          StartTime: "Long",
          EndTime: "Long",
          Granularity: "String"
        }
      },
      DescribeKnowledgeStorageMonitor: {
        url: "/",
        method: "POST",
        responseMode: 0,
        config: {
          query: {
            Version: "2025-11-14",
            Action: "DescribeKnowledgeStorageMonitor"
          },
          headers: {
            "Content-Type": "application/json"
          }
        },
        paramsType: {
          DatasetId: "String",
          StartTime: "Long",
          EndTime: "Long",
          Granularity: "String"
        }
      },
      DescribeMcpRuntimeLogs: {
        url: "/",
        method: "POST",
        responseMode: 0,
        config: {
          query: {
            Version: "2025-11-14",
            Action: "DescribeMcpRuntimeLogs"
          },
          headers: {
            "Content-Type": "application/json"
          }
        },
        paramsType: {
          McpServerId: "String",
          StartTime: "Long",
          EndTime: "Long",
          Keyword: "String",
          Page: "Int",
          Limit: "Int"
        }
      },
      DescribeMemoryTokenMonitor: {
        url: "/",
        method: "POST",
        responseMode: 0,
        config: {
          query: {
            Version: "2025-11-14",
            Action: "DescribeMemoryTokenMonitor"
          },
          headers: {
            "Content-Type": "application/json"
          }
        },
        paramsType: {
          MemoryId: "String",
          StartTime: "Long",
          EndTime: "Long",
          Granularity: "String"
        }
      },
      DescribeMemoryStorageMonitor: {
        url: "/",
        method: "POST",
        responseMode: 0,
        config: {
          query: {
            Version: "2025-11-14",
            Action: "DescribeMemoryStorageMonitor"
          },
          headers: {
            "Content-Type": "application/json"
          }
        },
        paramsType: {
          MemoryId: "String",
          StartTime: "Long",
          EndTime: "Long",
          Granularity: "String"
        }
      },
      ListMemories: {
        url: "/",
        method: "POST",
        responseMode: 0,
        config: {
          query: {
            Version: "2025-11-14",
            Action: "ListMemories"
          },
          headers: {
            "Content-Type": "application/json"
          }
        },
        paramsType: {
          MemoryCollectionId: "String",
          AgentUserId: "String",
          TopicId: "String",
          Query: "String",
          Page: "Long",
          PageSize: "Long",
          SortBy: "String",
          SortOrder: "String",
          CreatedAfter: "Long",
          CreatedBefore: "Long",
          OccurredAfter: "Long",
          OccurredBefore: "Long"
        }
      },
      QueryAgenticMemory: {
        url: "/",
        method: "POST",
        responseMode: 0,
        config: {
          query: {
            Version: "2025-11-14",
            Action: "QueryAgenticMemory"
          },
          headers: {
            "Content-Type": "application/json"
          }
        },
        paramsType: {
          MemoryCollectionId: "String",
          AgentUserId: "String",
          Query: "String",
          SceneId: "String",
          OccurredAfter: "Long",
          OccurredBefore: "Long",
          ReturnCitations: "Boolean",
          Limit: "Int",
          MaxSteps: "Int"
        }
      },
      DeleteMemory: {
        url: "/",
        method: "POST",
        responseMode: 0,
        config: {
          query: {
            Version: "2025-11-14",
            Action: "DeleteMemory"
          },
          headers: {
            "Content-Type": "application/json"
          }
        },
        paramsType: {
          MemoryCollectionId: "String",
          MemoryId: "String",
          AgentUserId: "String"
        }
      },
      UpdateMemory: {
        url: "/",
        method: "POST",
        responseMode: 0,
        config: {
          query: {
            Version: "2025-11-14",
            Action: "UpdateMemory"
          },
          headers: {
            "Content-Type": "application/json"
          }
        },
        paramsType: {
          MemoryCollectionId: "String",
          MemoryId: "String",
          Content: "String",
          AgentUserId: "String"
        }
      },
      QueryMemoryHistory: {
        url: "/",
        method: "POST",
        responseMode: 0,
        config: {
          query: {
            Version: "2025-11-14",
            Action: "QueryMemoryHistory"
          },
          headers: {
            "Content-Type": "application/json"
          }
        },
        paramsType: {
          MemoryCollectionId: "String",
          MemoryId: "String"
        }
      },
      ListTopics: {
        url: "/",
        method: "POST",
        responseMode: 0,
        config: {
          query: {
            Version: "2025-11-14",
            Action: "ListTopics"
          },
          headers: {
            "Content-Type": "application/json"
          }
        },
        paramsType: {
          MemoryCollectionId: "String"
        }
      },
      UpdateDocumentMetadata: {
        url: "/",
        method: "POST",
        responseMode: 0,
        config: {
          query: {
            Version: "2025-11-14",
            Action: "UpdateDocumentMetadata"
          },
          headers: {
            "Content-Type": "application/json"
          }
        },
        paramsType: {
          DatasetId: "String",
          OperationData: "Array"
        }
      },
      DeleteMetadata: {
        url: "/",
        method: "POST",
        responseMode: 0,
        config: {
          query: {
            Version: "2025-11-14",
            Action: "DeleteMetadata"
          },
          headers: {
            "Content-Type": "application/json"
          }
        },
        paramsType: {
          DatasetId: "String",
          MetadataId: "String"
        }
      },
      UpdateMetadata: {
        url: "/",
        method: "POST",
        responseMode: 0,
        config: {
          query: {
            Version: "2025-11-14",
            Action: "UpdateMetadata"
          },
          headers: {
            "Content-Type": "application/json"
          }
        },
        paramsType: {
          DatasetId: "String",
          MetadataId: "String",
          Name: "String"
        }
      },
      CreateMetadata: {
        url: "/",
        method: "POST",
        responseMode: 0,
        config: {
          query: {
            Version: "2025-11-14",
            Action: "CreateMetadata"
          },
          headers: {
            "Content-Type": "application/json"
          }
        },
        paramsType: {
          DatasetId: "String",
          Name: "String",
          Type: "String"
        }
      },
      DescribeMetadata: {
        url: "/",
        method: "POST",
        responseMode: 0,
        config: {
          query: {
            Version: "2025-11-14",
            Action: "DescribeMetadata"
          },
          headers: {
            "Content-Type": "application/json"
          }
        },
        paramsType: {
          DatasetId: "String"
        }
      },
      QueryAgenticMemoryStream: {
        url: "/",
        method: "POST",
        responseMode: 1,
        config: {
          query: {
            Version: "2025-11-14",
            Action: "QueryAgenticMemoryStream"
          },
          headers: {
            "Content-Type": "application/json"
          }
        },
        paramsType: {
          MemoryCollectionId: "String",
          AgentUserId: "String",
          Query: "String",
          Limit: "Int",
          SceneId: "String",
          ReturnCitations: "Boolean",
          OccurredAfter: "Int",
          OccurredBefore: "Int",
          MaxSteps: "Int"
        }
      },
      DescribeStructuredData: {
        url: "/",
        method: "POST",
        responseMode: 0,
        config: {
          query: {
            Version: "2025-11-14",
            Action: "DescribeStructuredData"
          },
          headers: {
            "Content-Type": "application/json"
          }
        },
        paramsType: {
          DatasetId: "String",
          DocumentId: "String",
          Page: "Int",
          PageSize: "Int",
          SearchColumn: "String",
          SearchValue: "String"
        }
      },
      BatchModifyStructuredData: {
        url: "/",
        method: "POST",
        responseMode: 0,
        config: {
          query: {
            Version: "2025-11-14",
            Action: "BatchModifyStructuredData"
          },
          headers: {
            "Content-Type": "application/json"
          }
        },
        paramsType: {
          DatasetId: "String",
          DocumentId: "String",
          Items: "Array"
        }
      },
      DescribeMemorySummaryStats: {
        url: "/",
        method: "POST",
        responseMode: 0,
        config: {
          query: {
            Version: "2025-11-14",
            Action: "DescribeMemorySummaryStats"
          },
          headers: {
            "Content-Type": "application/json"
          }
        },
        paramsType: {
          MemoryCollectionId: "String",
          MemoryUserId: "String"
        }
      },
      ListMemorySummaryUsers: {
        url: "/",
        method: "POST",
        responseMode: 0,
        config: {
          query: {
            Version: "2025-11-14",
            Action: "ListMemorySummaryUsers"
          },
          headers: {
            "Content-Type": "application/json"
          }
        },
        paramsType: {
          MemoryCollectionId: "String",
          UserIdKeyword: "String",
          SortBy: "String",
          SortOrder: "String",
          Page: "Int",
          PageSize: "Int"
        }
      },
      DescribeMemorySummaryArtifactFields: {
        url: "/",
        method: "POST",
        responseMode: 0,
        config: {
          query: {
            Version: "2025-11-14",
            Action: "DescribeMemorySummaryArtifactFields"
          },
          headers: {
            "Content-Type": "application/json"
          }
        },
        paramsType: {
          MemoryCollectionId: "String",
          Kind: "String",
          DefinitionKey: "String"
        }
      },
      DescribeMemorySummaryArtifacts: {
        url: "/",
        method: "POST",
        responseMode: 0,
        config: {
          query: {
            Version: "2025-11-14",
            Action: "DescribeMemorySummaryArtifacts"
          },
          headers: {
            "Content-Type": "application/json"
          }
        },
        paramsType: {
          MemoryCollectionId: "String",
          MemoryUserId: "String",
          Kind: "String",
          DefinitionKey: "String",
          Page: "Int",
          PageSize: "Int"
        }
      },
      DescribeMemorySummary: {
        url: "/",
        method: "POST",
        responseMode: 0,
        config: {
          query: {
            Version: "2025-11-14",
            Action: "DescribeMemorySummary"
          },
          headers: {
            "Content-Type": "application/json"
          }
        },
        paramsType: {
          MemoryCollectionId: "String",
          MemoryUserId: "String",
          Kind: "String",
          DefinitionKey: "String"
        }
      },
      ImportKcbaseDocuments: {
        url: "/",
        method: "POST",
        responseMode: 0,
        config: {
          query: {
            Version: "2025-11-14",
            Action: "ImportKcbaseDocuments"
          },
          headers: {
            "Content-Type": "application/json"
          }
        },
        paramsType: {
          DatasetId: "String",
          SourceType: "String",
          Ks3Paths: "Array",
          Ks3Files: "Array",
          WpsFiles: "Array",
          WpsUrls: "Array",
          Publinks: "Array",
          Ks3Credential: "Object",
          ParserId: "String",
          SecurityProcessingEnabled: "Boolean"
        }
      }
    });
  }
  /** 返回 node-fetch Response；通过 response.body 逐块消费 SSE，关闭 body 可主动断开。 */
  QueryAgenticMemoryStreamStream(params = {}) {
    return this.requestStream("QueryAgenticMemoryStream", params);
  }
};